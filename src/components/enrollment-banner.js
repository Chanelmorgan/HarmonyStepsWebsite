import React from 'react';
import './enrollment-banner.css';

const EnrollmentBanner = () => {
  return (
    <section className="enrollment-banner" aria-labelledby="enrollment-banner-title">
      <h2 id="enrollment-banner-title" className="enrollment-banner-title">Ready to take your next step?</h2>
      <a
        href="/contact-page"
        className="enrollment-banner-link"
      >
        Contact us to register <span aria-hidden="true">→</span>
      </a>
    </section>
  );
};

export default EnrollmentBanner;
