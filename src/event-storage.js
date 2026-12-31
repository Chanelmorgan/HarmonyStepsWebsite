import { getPhotoUrl, supabase, supabaseConfigured } from './lib/supabase-client';

const DATABASE_NAME = 'harmony-steps-events';
const STORE_NAME = 'events';
const REMOVED_KEY = 'harmony-steps-events-removed';

const openLocalDatabase = () => new Promise((resolve, reject) => {
  if (!window.indexedDB) {
    reject(new Error('Event storage is unavailable in this browser.'));
    return;
  }
  const request = window.indexedDB.open(DATABASE_NAME, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains(STORE_NAME)) {
      request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
    }
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error || new Error('Could not open event storage.'));
});

const readRemovedIds = () => {
  try {
    return JSON.parse(window.localStorage.getItem(REMOVED_KEY) || '[]');
  } catch (error) {
    return [];
  }
};

const localLoadEvents = async (defaults) => {
  const removedIds = readRemovedIds();
  const currentDefaults = defaults.filter((event) => !removedIds.includes(event.id));
  try {
    const database = await openLocalDatabase();
    const uploads = await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error || new Error('Could not load saved events.'));
    });
    const savedEvents = uploads
      .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt)
      .map(({ imageBlob, ...event }) => ({ ...event, image: imageBlob ? URL.createObjectURL(imageBlob) : '' }));
    return [...currentDefaults, ...savedEvents];
  } catch (error) {
    return currentDefaults;
  }
};

const mapEvent = (row) => ({
  id: row.id,
  title: row.title,
  date: row.event_date,
  time: row.event_time || '',
  location: row.location || '',
  description: row.description || '',
  link: row.link || '',
  imagePath: row.image_path || '',
  image: getPhotoUrl(row.image_path),
});

export const loadEvents = async (defaults = []) => {
  if (!supabaseConfigured) return localLoadEvents(defaults);

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data || []).map(mapEvent);
};

const makeObjectPath = (folder, file) => {
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^-|-$/g, '');
  const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${folder}/${id}-${safeName || 'photo'}`;
};

export const addEvent = async (event, imageFile) => {
  if (!supabaseConfigured) {
    const database = await openLocalDatabase();
    const record = {
      ...event,
      id: `event:${window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
      imageBlob: imageFile || null,
      createdAt: Date.now(),
    };
    await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).add(record);
      request.onsuccess = resolve;
      request.onerror = () => reject(request.error || new Error('Could not save this event.'));
    });
    return;
  }

  let imagePath = '';
  if (imageFile) {
    imagePath = makeObjectPath('events', imageFile);
    const { error: uploadError } = await supabase.storage.from('studio-photos').upload(imagePath, imageFile, {
      cacheControl: '3600',
      contentType: imageFile.type,
      upsert: false,
    });
    if (uploadError) throw uploadError;
  }

  const { error } = await supabase.from('events').insert({
    title: event.title,
    event_date: event.date,
    event_time: event.time,
    location: event.location,
    description: event.description,
    link: event.link || null,
    image_path: imagePath || null,
  });
  if (error) {
    if (imagePath) await supabase.storage.from('studio-photos').remove([imagePath]);
    throw error;
  }
};

export const removeEvent = async (event) => {
  if (!supabaseConfigured) {
    if (String(event.id).startsWith('event:')) {
      const database = await openLocalDatabase();
      await new Promise((resolve, reject) => {
        const request = database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).delete(event.id);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error('Could not remove this event.'));
      });
      return;
    }
    const removedIds = readRemovedIds();
    if (!removedIds.includes(event.id)) removedIds.push(event.id);
    window.localStorage.setItem(REMOVED_KEY, JSON.stringify(removedIds));
    return;
  }

  const { error } = await supabase.from('events').delete().eq('id', event.id);
  if (error) throw error;
  if (event.imagePath) {
    const { error: storageError } = await supabase.storage.from('studio-photos').remove([event.imagePath]);
    if (storageError) throw storageError;
  }
};
