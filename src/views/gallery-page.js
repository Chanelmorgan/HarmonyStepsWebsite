import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '../components/site-navigation';
import Footer from '../components/footer';
import './gallery-page.css';
import defaultGalleryImages from '../gallery-photos';
import { loadGalleryImages } from '../gallery-storage';
import { supabaseConfigured } from '../lib/supabase-client';

const GalleryPage = (props) => {
  const [images, setImages] = useState(() => (supabaseConfigured ? [] : defaultGalleryImages));
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadGalleryImages(defaultGalleryImages).then(setImages).catch((error) => setLoadError(error.message || 'Gallery photos could not be loaded.'));
  }, []);

  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const activeImage = activeImageIndex === null ? null : images[activeImageIndex];

  useEffect(() => {
    if (activeImageIndex === null) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveImageIndex(null);
      if (event.key === 'ArrowRight') setActiveImageIndex((index) => (index + 1) % images.length);
      if (event.key === 'ArrowLeft') setActiveImageIndex((index) => (index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [activeImageIndex, images.length]);

  return (
    <div className="gallery-page-container">
      <Helmet>
        <title>Gallery | Harmony Steps</title>
        <meta name="description" content="Explore photos of performances, events and life at Harmony Steps Dance Company in Eastbourne." />
        <meta property="og:title" content="Gallery | Harmony Steps" />
        <meta property="og:description" content="Explore performances, events and life at Harmony Steps Dance Company." />
      </Helmet>
      <Navbar rootClassName="navbar-root-class-name1" />
      
      <main className="gallery-page-content">
        <header className="gallery-page-heading studio-page-heading">
          <p className="gallery-page-eyebrow studio-page-eyebrow">Moments in motion</p>
          <h1 className="studio-page-title">Our Gallery</h1>
          <p className="studio-page-description">Take a look at the performances, events and moments that make our dance community special.</p>
        </header>

        <section className="gallery-container" aria-label="Harmony Steps photo gallery">
          {loadError && <p className="gallery-load-error" role="alert">Photos could not be loaded right now. Please try again later.</p>}
          {images.map((image, index) => (
            <button
              type="button"
              className="gallery-item"
              key={`${image.src}-${index}`}
              onClick={() => setActiveImageIndex(index)}
              aria-label={`View and download photo ${index + 1} larger`}
            >
              <img src={image.src} alt={`Harmony Steps dance gallery photo ${index + 1}`} className="gallery-image" loading="lazy" />
              <span className="gallery-item-action" aria-hidden="true">View photo <span>↗</span></span>
            </button>
          ))}
        </section>
      </main>

      {activeImage && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Expanded gallery photo" onClick={() => setActiveImageIndex(null)}>
          <div className="gallery-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="gallery-lightbox-toolbar">
              <span>Photo {activeImageIndex + 1} of {images.length}</span>
              <div className="gallery-lightbox-actions">
                <a className="gallery-download-button" href={activeImage.src} download aria-label={`Download photo ${activeImageIndex + 1}`}>
                  Download <span aria-hidden="true">↓</span>
                </a>
                <button type="button" className="gallery-lightbox-close" onClick={() => setActiveImageIndex(null)} aria-label="Close enlarged photo">×</button>
              </div>
            </div>
            <div className="gallery-lightbox-view">
              <button type="button" className="gallery-lightbox-nav gallery-lightbox-previous" onClick={() => setActiveImageIndex((activeImageIndex - 1 + images.length) % images.length)} aria-label="Previous photo">‹</button>
              <img src={activeImage.src} alt={`Harmony Steps dance gallery photo ${activeImageIndex + 1}`} />
              <button type="button" className="gallery-lightbox-nav gallery-lightbox-next" onClick={() => setActiveImageIndex((activeImageIndex + 1) % images.length)} aria-label="Next photo">›</button>
            </div>
          </div>
        </div>
      )}

      <Footer logo="Harmony Steps Dance" rootClassName="footer-root-class-name" />
    </div>
  );
};

export default GalleryPage;
