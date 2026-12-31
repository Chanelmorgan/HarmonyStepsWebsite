// Google review callout
import React from 'react';
import './google-review-callout.css';

const GoogleReviewCallout = () => {
  return (
    <div className="google-reviews-container">
      <div className="google-reviews-copy">
        <p className="google-reviews-eyebrow">A little love goes a long way</p>
        <h2 className="google-reviews-heading">Enjoying your time at Harmony Steps?</h2>
        <p className="google-reviews-text">A quick review helps other local families find a class that feels right for them.</p>
      </div>
      <a
        href="https://g.page/r/CTb5kuR2KWThEAE/review"
        target="_blank"
        rel="noopener noreferrer"
        className="google-reviews-link"
      >
        Write a Google review <span aria-hidden="true">→</span>
      </a>
    </div>
  );
};

export default GoogleReviewCallout;
