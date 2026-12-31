import { getPhotoUrl, supabase, supabaseConfigured } from './lib/supabase-client';

const DATABASE_NAME = 'harmony-steps-gallery';
const STORE_NAME = 'uploads';
const REMOVED_KEY = 'harmony-steps-gallery-removed';

const openLocalDatabase = () => new Promise((resolve, reject) => {
  if (!window.indexedDB) {
    reject(new Error('Photo storage is unavailable in this browser.'));
    return;
  }
  const request = window.indexedDB.open(DATABASE_NAME, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains(STORE_NAME)) {
      request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
    }
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error || new Error('Could not open photo storage.'));
});

const readRemovedIds = () => {
  try {
    return JSON.parse(window.localStorage.getItem(REMOVED_KEY) || '[]');
  } catch (error) {
    return [];
  }
};

const readLocalUploads = async () => {
  const database = await openLocalDatabase();
  return new Promise((resolve, reject) => {
    const request = database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error || new Error('Could not load uploaded photos.'));
  });
};

const mapPhoto = (row) => ({
  id: row.id,
  name: row.alt_text || row.image_path.split('/').pop(),
  alt: row.alt_text || '',
  src: getPhotoUrl(row.image_path),
  imagePath: row.image_path,
  isUploaded: !row.image_path.startsWith('/'),
});

export const loadGalleryImages = async (defaults) => {
  if (supabaseConfigured) {
    const { data, error } = await supabase
      .from('gallery_photos')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return (data || []).map(mapPhoto);
  }

  const removedIds = readRemovedIds();
  const standardImages = defaults
    .map((image) => ({ ...image, id: `default:${image.src}`, isUploaded: false }))
    .filter((image) => !removedIds.includes(image.id));
  try {
    const uploads = await readLocalUploads();
    const uploadedImages = uploads
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((image) => ({
        id: image.id,
        alt: image.name,
        name: image.name,
        src: URL.createObjectURL(image.blob),
        isUploaded: true,
      }));
    return [...standardImages, ...uploadedImages];
  } catch (error) {
    return standardImages;
  }
};

const makeObjectPath = (file) => {
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^-|-$/g, '');
  const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `gallery/${id}-${safeName || 'photo'}`;
};

export const addGalleryFiles = async (files) => {
  if (!supabaseConfigured) {
    await Promise.all(files.map((file) => new Promise(async (resolve, reject) => {
      try {
        const database = await openLocalDatabase();
        const id = `upload:${window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
        const request = database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).add({ id, name: file.name, blob: file, createdAt: Date.now() });
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error(`Could not save ${file.name}.`));
      } catch (error) {
        reject(error);
      }
    })));
    return;
  }

  const addedPaths = [];
  try {
    for (const file of files) {
      const imagePath = makeObjectPath(file);
      const { error: uploadError } = await supabase.storage.from('studio-photos').upload(imagePath, file, {
        cacheControl: '3600',
        contentType: file.type,
        upsert: false,
      });
      if (uploadError) throw uploadError;
      addedPaths.push(imagePath);
      const { error: rowError } = await supabase.from('gallery_photos').insert({ image_path: imagePath, alt_text: file.name });
      if (rowError) throw rowError;
    }
  } catch (error) {
    if (addedPaths.length) await supabase.storage.from('studio-photos').remove(addedPaths);
    throw error;
  }
};

export const removeGalleryImage = async (image) => {
  if (supabaseConfigured) {
    const { error } = await supabase.from('gallery_photos').delete().eq('id', image.id);
    if (error) throw error;
    if (image.isUploaded && image.imagePath) {
      const { error: storageError } = await supabase.storage.from('studio-photos').remove([image.imagePath]);
      if (storageError) throw storageError;
    }
    return;
  }

  if (image.isUploaded) {
    const database = await openLocalDatabase();
    await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).delete(image.id);
      request.onsuccess = resolve;
      request.onerror = () => reject(request.error || new Error('Could not delete the uploaded photo.'));
    });
    return;
  }
  const removedIds = readRemovedIds();
  if (!removedIds.includes(image.id)) removedIds.push(image.id);
  window.localStorage.setItem(REMOVED_KEY, JSON.stringify(removedIds));
};

export const restoreDefaultGallery = async (defaults = []) => {
  if (supabaseConfigured) {
    const { data, error: readError } = await supabase.from('gallery_photos').select('id, image_path');
    if (readError) throw readError;
    const uploadedPaths = (data || []).map((row) => row.image_path).filter((path) => path && !path.startsWith('/'));
    if (uploadedPaths.length) {
      const { error: storageError } = await supabase.storage.from('studio-photos').remove(uploadedPaths);
      if (storageError) throw storageError;
    }
    const { error: deleteError } = await supabase.from('gallery_photos').delete().not('id', 'is', null);
    if (deleteError) throw deleteError;
    const rows = defaults.map((image) => ({ image_path: image.src, alt_text: image.alt || '' }));
    const { error: insertError } = await supabase.from('gallery_photos').upsert(rows, { onConflict: 'image_path', ignoreDuplicates: true });
    if (insertError) throw insertError;
    return;
  }

  window.localStorage.removeItem(REMOVED_KEY);
  const database = await openLocalDatabase();
  await new Promise((resolve, reject) => {
    const request = database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).clear();
    request.onsuccess = resolve;
    request.onerror = () => reject(request.error || new Error('Could not restore the original gallery.'));
  });
};
