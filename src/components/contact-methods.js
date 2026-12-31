import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './contact-methods.css'

const ContactMethods = (props) => {
  return (
    <div
      className={`contact-methods-contact20 thq-section-padding ${props.rootClassName} `}
    >
      <div className="contact-methods-max-width thq-section-max-width">
        <div className="contact-methods-section-title">
          <span>
            {props.content2 ?? (
              <Fragment>
                <span className="contact-methods-text11 thq-body-small">
                  Get in touch with us today!
                </span>
              </Fragment>
            )}
          </span>
          <div className="contact-methods-content">
            {props.heading1 ?? <h2 className="contact-methods-text12 thq-heading-2">Contact us</h2>}
          </div>
        </div>
        <div className="contact-methods-row">
          <div className="contact-methods-content1 contact-methods-card">
            <span className="contact-methods-icon-wrap" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="contact-methods-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            </span>
            <div className="contact-methods-contact-info">
              <div className="contact-methods-content2">
                <h3 className="contact-methods-text02 thq-heading-3">Email</h3>
                {props.content3 ?? <p className="contact-methods-text10">Contact us for more information.</p>}
              </div>
              <span>
                {props.email1 ?? (
                  <Fragment>
                    <a
                      href="mailto:harmonystepsdance@gmail.com?subject="
                      className="contact-methods-link2 thq-body-small"
                    >
                      harmonystepsdance@gmail.com
                    </a>
                  </Fragment>
                )}
              </span>
            </div>
          </div>
          <div className="contact-methods-content3 contact-methods-card">
            <span className="contact-methods-icon-wrap" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="contact-methods-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z"/></svg>
            </span>
            <div className="contact-methods-contact-info1">
              <div className="contact-methods-content4">
                <h3 className="contact-methods-text04 thq-heading-3">Phone</h3>
                {props.content4 ?? <p className="contact-methods-text14 thq-body-large">Join our community and stay connected with fellow dancers!</p>}
              </div>
              <span>
                {props.phone1 ?? (
                  <Fragment>
                    <a
                      href="tel:+447596257102"
                      className="contact-methods-link1 thq-body-small"
                    >
                      +44  7596 257 102
                    </a>
                  </Fragment>
                )}
              </span>
            </div>
          </div>
          <div className="contact-methods-content5 contact-methods-card">
            <span className="contact-methods-icon-wrap contact-methods-social-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="contact-methods-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>
            </span>
            <div className="contact-methods-contact-info2">
              <div className="contact-methods-content6">
                <h3 className="contact-methods-text06 thq-heading-3">Social Media</h3>
                {props.content5 ?? <p className="contact-methods-text13 thq-body-large">Follow us on social media.</p>}
              </div>
              <div className="contact-methods-social-links">
                <a href="https://www.instagram.com/harmonystepsdance/" target="_blank" rel="noreferrer noopener" className="contact-methods-social-link" aria-label="Visit Harmony Steps on Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" className="contact-methods-social-dot"/></svg> Instagram
                </a>
                <a href="https://www.facebook.com/p/Harmony-Steps-Dance-61559516900496/" target="_blank" rel="noreferrer noopener" className="contact-methods-social-link" aria-label="Visit Harmony Steps on Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.5-1.5h1.7V4a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.5v8H14Z"/></svg> Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

ContactMethods.defaultProps = {
  address1: undefined,
  content3: undefined,
  phone1: undefined,
  content2: undefined,
  heading1: undefined,
  content5: undefined,
  rootClassName: '',
  email1: undefined,
  content4: undefined,
}

ContactMethods.propTypes = {
  address1: PropTypes.element,
  content3: PropTypes.element,
  phone1: PropTypes.element,
  content2: PropTypes.element,
  heading1: PropTypes.element,
  content5: PropTypes.element,
  rootClassName: PropTypes.string,
  email1: PropTypes.element,
  content4: PropTypes.element,
}

export default ContactMethods
