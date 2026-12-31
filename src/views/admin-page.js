import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import defaultGalleryImages from '../gallery-photos';
import { addGalleryFiles, loadGalleryImages, removeGalleryImage, restoreDefaultGallery } from '../gallery-storage';
import defaultEvents from '../event-data';
import { addEvent, loadEvents, removeEvent } from '../event-storage';
import { supabase, supabaseConfigured } from '../lib/supabase-client';
import './admin-page.css';

const AdminPage = () => {
  const [images, setImages] = useState([]);
  const [events, setEvents] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [eventNotice, setEventNotice] = useState('');
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminStatus, setAdminStatus] = useState(null);
  const [adminCheckError, setAdminCheckError] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const refreshGallery = () => loadGalleryImages(defaultGalleryImages)
    .then(setImages)
    .catch((error) => setNotice(error.message || 'The shared gallery could not be loaded.'));
  const refreshEvents = () => loadEvents(defaultEvents)
    .then(setEvents)
    .catch((error) => setEventNotice(error.message || 'Shared events could not be loaded.'));

  useEffect(() => {
    if (!supabaseConfigured) {
      setAuthLoading(false);
      return undefined;
    }
    let mounted = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) setLoginError(error.message);
      setSession(data?.session || null);
      setAuthLoading(false);
    }).catch((error) => {
      if (mounted) {
        setLoginError(error.message || 'Could not check your sign-in status.');
        setAuthLoading(false);
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoginError('');
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session?.user?.id) {
      setAdminStatus(null);
      return;
    }
    let mounted = true;
    setAdminStatus(null);
    setAdminCheckError('');
    supabase.from('admin_users').select('user_id').eq('user_id', session.user.id).maybeSingle()
      .then(({ data, error }) => {
        if (!mounted) return;
        setAdminStatus(Boolean(data));
        if (error) setAdminCheckError(error.message);
      });
    return () => { mounted = false; };
  }, [session?.user?.id]);

  useEffect(() => {
    if (adminStatus) {
      refreshGallery();
      refreshEvents();
    }
  }, [adminStatus]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginBusy(true);
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email: loginEmail.trim(), password: loginPassword });
    setLoginBusy(false);
    if (error) setLoginError(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setAdminStatus(null);
  };

  const handleAddEvent = async (submitEvent) => {
    submitEvent.preventDefault();
    const form = submitEvent.currentTarget;
    const formData = new FormData(form);
    const image = form.elements.eventImage.files[0] || null;
    if (image && (!image.type.startsWith('image/') || image.size > 15 * 1024 * 1024)) {
      setEventNotice('Choose an image file up to 15 MB.');
      return;
    }
    const link = String(formData.get('link') || '').trim();
    if (link) {
      try {
        const parsedLink = new URL(link);
        if (!['http:', 'https:'].includes(parsedLink.protocol)) throw new Error('Unsupported link type');
      } catch (error) {
        setEventNotice('Enter a complete event link beginning with https:// or http://.');
        return;
      }
    }
    const event = {
      title: String(formData.get('title')).trim(),
      date: String(formData.get('date')),
      time: String(formData.get('time')).trim(),
      location: String(formData.get('location')).trim(),
      description: String(formData.get('description')).trim(),
      link,
    };
    setBusy(true);
    setEventNotice('');
    try {
      await addEvent(event, image);
      await refreshEvents();
      form.reset();
      setEventNotice('Event published to the shared events page.');
    } catch (error) {
      setEventNotice(error.message || 'This event could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveEvent = async (event) => {
    if (!window.confirm(`Remove “${event.title}” from the events page?`)) return;
    setBusy(true);
    setEventNotice('');
    try {
      await removeEvent(event);
      await refreshEvents();
      setEventNotice('Event removed from the shared events page.');
    } catch (error) {
      setEventNotice(error.message || 'This event could not be removed.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;
    const invalidFile = files.find((file) => !file.type.startsWith('image/') || file.size > 15 * 1024 * 1024);
    if (invalidFile) {
      setNotice(`${invalidFile.name} could not be added. Choose image files up to 15 MB each.`);
      return;
    }
    setBusy(true);
    setNotice('');
    try {
      await addGalleryFiles(files);
      await refreshGallery();
      setNotice(`${files.length} ${files.length === 1 ? 'photo' : 'photos'} published to the shared gallery.`);
    } catch (error) {
      setNotice(error.message || 'The photos could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (image) => {
    const confirmed = window.confirm(`Remove ${image.name || image.alt || 'this photo'} from the gallery?`);
    if (!confirmed) return;
    setBusy(true);
    setNotice('');
    try {
      await removeGalleryImage(image);
      await refreshGallery();
      setNotice('Photo removed from the shared gallery.');
    } catch (error) {
      setNotice(error.message || 'The photo could not be removed.');
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    if (!window.confirm('Restore the original gallery and remove uploaded photos?')) return;
    setBusy(true);
    setNotice('');
    try {
      await restoreDefaultGallery(defaultGalleryImages);
      await refreshGallery();
      setNotice('The original gallery has been restored for all visitors.');
    } catch (error) {
      setNotice(error.message || 'The original gallery could not be restored.');
    } finally {
      setBusy(false);
    }
  };

  if (!supabaseConfigured) {
    return (
      <div className="gallery-admin-page">
        <main className="gallery-admin-auth-card">
          <p className="gallery-admin-eyebrow">Studio tools</p>
          <h1>Connect Supabase</h1>
          <p>Add the Supabase project URL and publishable key to the app environment before using the shared admin.</p>
        </main>
      </div>
    );
  }

  if (authLoading) {
    return <div className="gallery-admin-page"><main className="gallery-admin-auth-card"><p>Checking sign-in…</p></main></div>;
  }

  if (!session) {
    return (
      <div className="gallery-admin-page">
        <main className="gallery-admin-auth-card">
          <p className="gallery-admin-eyebrow">Studio tools</p>
          <h1>Admin sign-in</h1>
          <p>Sign in with the admin account for Harmony Steps.</p>
          <form className="gallery-admin-login-form" onSubmit={handleLogin}>
            <label>Email<input type="email" autoComplete="username" required value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} /></label>
            <label>Password<input type="password" autoComplete="current-password" required value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} /></label>
            {loginError && <p className="gallery-admin-login-error" role="alert">{loginError}</p>}
            <button type="submit" disabled={loginBusy}>{loginBusy ? 'Signing in…' : 'Sign in'}</button>
          </form>
        </main>
      </div>
    );
  }

  if (adminStatus === null) {
    return <div className="gallery-admin-page"><main className="gallery-admin-auth-card"><p>Checking admin access…</p></main></div>;
  }

  if (!adminStatus) {
    return (
      <div className="gallery-admin-page">
        <main className="gallery-admin-auth-card">
          <p className="gallery-admin-eyebrow">Studio tools</p>
          <h1>Admin access required</h1>
          <p>{adminCheckError || 'This signed-in account is not listed as an admin in Supabase.'}</p>
          <button type="button" onClick={handleLogout}>Sign out</button>
        </main>
      </div>
    );
  }

  return (
    <div className="gallery-admin-page">
      <Helmet>
        <title>Gallery Admin | Harmony Steps</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <header className="gallery-admin-topbar">
        <Link className="gallery-admin-brand" to="/">HARMONY STEPS</Link>
        <Link className="gallery-admin-back" to="/event-page">View public events <span aria-hidden="true">↗</span></Link>
        <Link className="gallery-admin-back" to="/gallery-page">View public gallery <span aria-hidden="true">↗</span></Link>
        <button className="gallery-admin-signout" type="button" onClick={handleLogout}>Sign out</button>
      </header>

      <main className="gallery-admin-main">
        <p className="gallery-admin-eyebrow">Studio tools</p>
        <h1>Studio admin</h1>
        <p className="gallery-admin-intro">Manage Harmony Steps events and gallery photos.</p>

        <nav className="admin-section-nav" aria-label="Admin sections">
          <a href="#event-manager">Manage events</a>
          <a href="#gallery-manager">Manage gallery</a>
        </nav>

        <section className="event-admin-section" id="event-manager" aria-labelledby="event-admin-title">
          <div className="event-admin-heading">
            <div>
              <p className="gallery-admin-eyebrow">On the calendar</p>
              <h2 id="event-admin-title">Manage events</h2>
              <p>Add event details and an optional poster or photo. Added events appear on the public Events page.</p>
            </div>
          </div>
          <form className="event-admin-form" onSubmit={handleAddEvent}>
            <label>Event name<input name="title" type="text" required maxLength="120" placeholder="e.g. Summer showcase" /></label>
            <label>Date<input name="date" type="date" required /></label>
            <label>Time<input name="time" type="text" required maxLength="80" placeholder="e.g. 2:00 pm" /></label>
            <label>Location<input name="location" type="text" required maxLength="120" placeholder="Venue and town" /></label>
            <label className="event-admin-full-row">Description<textarea name="description" required maxLength="1200" rows="4" placeholder="Share what guests can expect." /></label>
            <label>Information link (optional)<input name="link" type="url" placeholder="https://example.com/event" /></label>
            <label>Event image (optional)<input name="eventImage" type="file" accept="image/*" /></label>
            <div className="event-admin-submit-row"><button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Add event'}</button></div>
          </form>
          {eventNotice && <p className="gallery-admin-notice" role="status">{eventNotice}</p>}
          <div className="event-admin-list-heading"><h3>Current events <span>{events.length}</span></h3></div>
          <div className="event-admin-list">
            {events.map((event) => (
              <article className="event-admin-row" key={event.id}>
                {event.image && <img src={event.image} alt="" loading="lazy" />}
                <div><strong>{event.title}</strong><span>{event.date} · {event.time} · {event.location}</span></div>
                <button type="button" onClick={() => handleRemoveEvent(event)} disabled={busy}>Remove</button>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-admin-upload" id="gallery-manager" aria-label="Add photos">
          <div>
            <h2>Add photos</h2>
            <p>Choose one or more image files. JPG, PNG, WebP and other browser-supported image formats are accepted, up to 15 MB each.</p>
          </div>
          <label className="gallery-admin-upload-button">
            {busy ? 'Please wait…' : 'Choose photos'}
            <input type="file" accept="image/*" multiple onChange={handleUpload} disabled={busy} />
          </label>
        </section>

        <div className="gallery-admin-library-heading">
          <h2>Photos <span>{images.length}</span></h2>
          <button type="button" className="gallery-admin-restore" onClick={handleRestore} disabled={busy}>Restore original gallery</button>
        </div>

        {notice && <p className="gallery-admin-notice" role="status">{notice}</p>}

        <section className="gallery-admin-grid" aria-label="Manage gallery photos">
          {images.map((image, index) => (
            <article className="gallery-admin-photo" key={image.id}>
              <img src={image.src} alt={image.name || `Harmony Steps gallery photo ${index + 1}`} loading="lazy" />
              <div className="gallery-admin-photo-footer">
                <span title={image.name || image.src.split('/').pop()}>{image.name || image.src.split('/').pop()}</span>
                <button type="button" onClick={() => handleRemove(image)} disabled={busy} aria-label={`Remove photo ${index + 1}`}>Remove</button>
              </div>
            </article>
          ))}
        </section>

        <p className="gallery-admin-storage-note">Event and gallery changes are saved centrally and shown to all visitors.</p>
      </main>
    </div>
  );
};

export default AdminPage;
