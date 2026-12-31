import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Navbar from '../components/site-navigation';
import Footer from '../components/footer';
import './events-page.css';
import defaultEvents from '../event-data';
import { loadEvents } from '../event-storage';
import { supabaseConfigured } from '../lib/supabase-client';

const formatEventDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

const EventsPage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState(() => (supabaseConfigured ? [] : defaultEvents));
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadEvents(defaultEvents).then(setUpcomingEvents).catch((error) => setLoadError(error.message || 'Events could not be loaded.'));
  }, []);

  return (
    <div className="event-page-container">
      <Helmet>
        <title>Events | Harmony Steps</title>
        <meta name="description" content="Explore dance performances, competitions and events from Harmony Steps." />
        <meta property="og:title" content="Events | Harmony Steps" />
        <meta property="og:description" content="Explore dance performances, competitions and events from Harmony Steps." />
      </Helmet>

      <Navbar text3="Upcoming Events" rootClassName="navbar-root-class-name4" />

      <main className="events-page-content">
        <header className="events-page-heading studio-page-heading">
          <p className="studio-page-eyebrow">On the calendar</p>
          <h1 className="studio-page-title">Events &amp; performances</h1>
          <p className="studio-page-description">Discover the competitions, showcases and special moments that bring our dance community together.</p>
        </header>

      <section className="events-section" aria-label="Dance events">
        <div className={`events-container${upcomingEvents.length === 1 ? ' events-container-single' : ''}`}>
          {loadError && <p className="events-empty-state" role="alert">Events could not be loaded right now. Please try again later or contact the studio.</p>}
          {!loadError && upcomingEvents.length === 0 && (
            <div className="events-empty-state">
              <span className="events-empty-mark" aria-hidden="true">✦</span>
              <h2>No upcoming events currently</h2>
              <p>For more information, get in touch with Harmony Steps.</p>
              <div className="events-empty-actions">
                <Link to="/contact-page">Contact the studio <span aria-hidden="true">→</span></Link>
                <a href="mailto:harmonystepsdance@gmail.com">harmonystepsdance@gmail.com</a>
              </div>
            </div>
          )}
          {upcomingEvents.map((event) => (
            <article key={event.id} className="event-item">
              <h2 className="event-title">{event.title}</h2>
              <div className="event-card-body">
                <div className="event-image-container">
                  {event.image ? <img src={event.image} alt={`Promotional image for ${event.title}`} className="event-image" loading="lazy" /> : <div className="event-image-placeholder" aria-hidden="true">Harmony Steps</div>}
                </div>
                <div className="event-info">
                  <p className="event-date-time">
                    <span className="event-date"><span aria-hidden="true">◷</span> {formatEventDate(event.date)}</span>
                    <span className="event-time">{event.time}</span>
                  </p>
                  <p className="event-location"><span aria-hidden="true">⌖</span> {event.location}</p>
                  <p className="event-description">{event.description}</p>
                  {event.link && <a className="buy-tickets-button" href={event.link} target="_blank" rel="noopener noreferrer">
                    More information <span aria-hidden="true">↗</span>
                  </a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      </main>

      <Footer rootClassName="footer-root-class-name4" />
    </div>
  );
};

export default EventsPage;
