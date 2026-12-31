import React, { Fragment } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet'

import Navbar from '../components/site-navigation'
import ContactForm from '../components/contact-form'
import ContactMethods from '../components/contact-methods'
import StudioMap from '../components/studio-map'
import Footer from '../components/footer'
import './contact-page.css'

const ContactPage = () => {
  const location = useLocation()
  const requestedLesson = new URLSearchParams(location.search).get('lesson')
  const initialMessage = requestedLesson
    ? `Hello, I’d like to enquire about the private lesson available on ${requestedLesson}. Please let me know if this slot is still available.`
    : ''

  return (
  <div className="contact-page-container">
    <Helmet>
      <title>Contact | Harmony Steps</title>
      <meta name="description" content="Contact Harmony Steps Dance Company in Eastbourne about classes, performances and getting started." />
      <meta property="og:title" content="Contact | Harmony Steps" />
      <meta property="og:description" content="Get in touch with Harmony Steps in Eastbourne." />
    </Helmet>
    <Navbar rootClassName="navbar-root-class-name2" />

    <main className="contact-page-main">
      <section className="contact-page-form-panel" aria-labelledby="contact-page-title">
        <div className="contact-page-intro">
          <p>We’d love to hear from you</p>
          <h1 id="contact-page-title">Contact us</h1>
          <span>Questions about classes, getting started or finding the right fit? Send us a message and we’ll help you take the next step.</span>
        </div>
        <ContactForm
          action={<span>Send message</span>}
          content2={<span>We’re here to help</span>}
          heading1={<h2>Send us a message</h2>}
          imageAlt=""
          imageSrc="/cheerleading-1400w.webp"
          initialMessage={initialMessage}
          rootClassName="contact-form-root-class-name"
        />
      </section>

      <aside className="contact-page-map-panel" aria-label="Harmony Steps location in Eastbourne">
        <div className="contact-page-map-accent" aria-hidden="true"></div>
        <StudioMap
          content1={<p>Our studio is in Eastbourne. Contact us if you need directions before your visit.</p>}
          heading1={<h2>Find us</h2>}
          rootClassName="map-root-class-name"
        />
        <p className="contact-page-map-caption">Eastbourne, East Sussex</p>
      </aside>
    </main>

    <ContactMethods
      email1={<a href="mailto:harmonystepsdance@gmail.com" className="contact-page-link">harmonystepsdance@gmail.com</a>}
      phone1={<a href="tel:+447909318613" className="contact-page-link1">+44 7909 318 613</a>}
      address1={
        <Fragment>
          <a href="https://www.instagram.com/harmonystepsdance/" target="_blank" rel="noreferrer noopener" className="contact-page-link2">Instagram</a>
          <span aria-hidden="true"> · </span>
          <a href="https://www.facebook.com/p/Harmony-Steps-Dance-61559516900496/" target="_blank" rel="noreferrer noopener" className="contact-page-link2">Facebook</a>
        </Fragment>
      }
      content2={<span>Direct contact details</span>}
      content3={<p>For class enquiries and general questions.</p>}
      content4={<p>Call us if you’d prefer to speak with someone.</p>}
      content5={<p>Follow the studio for news and updates.</p>}
      heading1={<h2>Prefer to contact us directly?</h2>}
      rootClassName="contact-methods-root-class-name"
    />

    <Footer rootClassName="footer-root-class-name1" />
  </div>
  )
}

export default ContactPage
