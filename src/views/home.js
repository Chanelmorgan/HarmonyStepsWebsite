import React, { Fragment } from 'react'
import { Link } from 'react-router-dom'

import { Helmet } from 'react-helmet'
import TeacherProfile from '../components/teacher-profile'
import Navbar from '../components/site-navigation'
import FaqQuestion from '../components/faq-question'
import Footer from '../components/footer'
import GoogleReviewCallout from '../components/google-review-callout';
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container">
      <Helmet>
        <title>Harmony Steps | Dance, Cheer &amp; Musical Theatre in Eastbourne</title>
        <meta name="description" content="Welcoming dance, cheer and musical theatre classes in Eastbourne for dancers aged 3 and up. Find your class at Harmony Steps." />
        <meta property="og:title" content="Harmony Steps | Dance, Cheer & Musical Theatre" />
        <meta property="og:description" content="Find a welcoming dance, cheer or musical theatre class in Eastbourne." />
      </Helmet>
      
      <Navbar
        text3="About"
        rootClassName="navbar-root-class-name4"
      ></Navbar>
     
      <section className="home-intro" aria-labelledby="home-intro-title">
        <div className="home-intro-inner">
          <div className="home-intro-content">
            <p className="home-intro-eyebrow">Harmony Steps</p>
            <h1 id="home-intro-title">Confidence starts with your first dance step.</h1>
            <p className="home-intro-description">
              Dance classes for children aged 3 and up, with a welcoming place to learn, grow and perform.
            </p>
            <div className="home-intro-actions">
              <Link to="/classes-page" className="home-intro-primary">Explore classes <span aria-hidden="true">→</span></Link>
              <a href="#home-teachers" className="home-intro-secondary">Meet the team</a>
            </div>
            <ul className="home-intro-highlights" aria-label="About our classes">
              <li><strong>Age 3+</strong><span>classes for young dancers</span></li>
              <li><strong>All levels</strong><span>beginners are welcome</span></li>
              <li><strong>Eastbourne</strong><span>local studio</span></li>
            </ul>
          </div>
          <figure className="home-intro-photo">
            <img src="/home-stage-dancers.jpg" alt="Four Harmony Steps dancers performing together on stage" />
            <figcaption><span aria-hidden="true">✦</span> A place to grow and perform</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-pathways" aria-labelledby="home-pathways-title">
        <div className="home-pathways-inner">
          <div className="home-pathways-intro">
            <p className="home-section-eyebrow">Your next step starts here</p>
            <h2 id="home-pathways-title">A class for every kind of performer</h2>
            <p>Explore the styles, find your fit, and get all the details in one place.</p>
          </div>
          <div className="home-pathway-grid">
            <Link to="/classes-page" className="home-pathway-card">
              <span className="home-pathway-number" aria-hidden="true">01</span>
              <span className="home-pathway-tag">Move & express</span>
              <h3>Competition Teams</h3>
              <p>Travel and compete across the world with Harmony Steps.</p>
              <span className="home-pathway-link">Explore classes <span aria-hidden="true">→</span></span>
            </Link>
            <Link to="/classes-page" className="home-pathway-card">
              <span className="home-pathway-number" aria-hidden="true">02</span>
              <span className="home-pathway-tag">HSDC</span>
              <h3>Recreational Dance</h3>
              <p>Build confidence, performance skills and stage presence together.</p>
              <span className="home-pathway-link">Explore classes <span aria-hidden="true">→</span></span>
            </Link>
            <Link to="/classes-page" className="home-pathway-card">
              <span className="home-pathway-number" aria-hidden="true">03</span>
              <span className="home-pathway-tag">Personal</span>
              <h3>Private Lessons</h3>
              <p>1-to-1 classes tailored to your level, created to improve your technique and confidence.</p>
              <span className="home-pathway-link">Explore classes <span aria-hidden="true">→</span></span>
            </Link>
          </div>
          <p className="home-pathways-note">Classes welcome dancers from age 3, with options for different ages and experience levels.</p>
        </div>
      </section>

      <section className="home-teachers" id="home-teachers" aria-labelledby="home-teachers-title">
        <div className="home-teachers-intro">
          <p className="home-section-eyebrow">Your teacher</p>
          <h2 id="home-teachers-title" className="about-page-text thq-heading-2 home-teachers-heading">Meet Bianca</h2>
          <p>Studio owner, teacher and the person behind Harmony Steps.</p>
        </div>
      <div className="home-teacher-grid">
        <TeacherProfile
          feature1ImageAlt="Bianca, studio owner at Harmony Steps"
          feature1ImageSrc="/bianca-studio-owner.jpg"
          feature1Title={<h3 className="teacher-profile-text2 thq-heading-2">Bianca <span>Studio owner</span></h3>}
          rootClassName="teacher-profile-root-class-name"
          feature1Description={
            <p className="home-teacher-bio">
              Bianca began dancing at the age of 4 and started working professionally at 14. She has performed in two national musical theatre tours and worked on television. After teaching dance, musical theatre and gymnastics from age 16, she opened Harmony Steps in 2024. The studio’s competition teams have since become regional champions and qualified for the World Dance Championships in New York.
            </p>
          }
        />
      </div>
      </section>

      <section className="home-first-class" aria-labelledby="home-first-class-title">
        <div className="home-first-class-inner">
          <div className="home-first-class-image">
            <img src="/regular_Dance_Studio.jpg" alt="The welcoming Harmony Steps dance studio" />
            <span className="home-first-class-image-note">A studio for every step</span>
          </div>
          <div className="home-first-class-copy">
            <p className="home-section-eyebrow">Your first class starts here</p>
            <h2 id="home-first-class-title">Make room for a little more confidence.</h2>
            <p>Whether it’s their very first class or a new challenge, we’ll help you find the right place to begin. Come as you are, meet the team and discover what feels right.</p>
            <div className="home-first-class-actions">
              <Link to="/classes-page" className="home-first-class-primary">Find your class <span aria-hidden="true">→</span></Link>
              <Link to="/contact-page" className="home-first-class-secondary">Ask us a question</Link>
            </div>
            <p className="home-first-class-detail"><span aria-hidden="true">✦</span> Welcoming dancers aged 3+ in Eastbourne</p>
          </div>
        </div>
      </section>

     
      <div className="home-faq">
        <div className="faqContainer">
          <div className="home-faq1">
            <div className="home-container4">
              <h2 className="home-text42 heading2">Frequently Asked Questions</h2>
              <Link to="/contact-page" className="home-faq-contact">Still have a question? Get in touch <span aria-hidden="true">→</span></Link>
            </div>
            <div className="home-container5">
              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text48">
                     We offer a wide range of dance styles including  cheerleading, commercial, contemporary, lyrical, musical theatre, and our famous competition teams.
                    </span>
                  </Fragment>
                }
                answer="We offer a wide range of dance styles including commercial, contemporary, ballet, tap, jazz, lyrical, and our competition teams."
                question="What styles of dance do you offer?"
              ></FaqQuestion>
              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text49">
                      Our classes are designed for dancers of ages 3+. We have classes tailored to each age and skill level.
                    </span>
                  </Fragment>
                }
                answer="Our classes are designed for dancers of ages 3+. We have classes tailored to each age and skill level."
                question="What age groups do you teach?"
              ></FaqQuestion>
              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text50">
                      We welcome dancers of all levels, from beginners to advanced, you don’t need any prior experience to join HSDC. 
                    </span>
                  </Fragment>
                }
                answer=" We welcome dancers of all levels, from beginners to advanced, you don’t need any prior experience to join HSDC. "
                question="Do I need prior dance experience to join?"
              ></FaqQuestion>
              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text51">
                      You can register online through our website or in person at our studio during business hours. Visit our classes page to get started.
                    </span>
                  </Fragment>
                }
                answer="You can register online through our website or in person at our studio during business hours. Visit our classes page to get started."
                question="How do I register for classes?"
              ></FaqQuestion>
              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Our competitive dance season typically runs from September through July, with classes running all year round.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Our competitive dance season typically runs from September through July, with classes running all year round."
                question="When does the new dance season start?"
              ></FaqQuestion>

              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Yes, mid-season enrollment is available depending on class availability. We’ll help you find the right fit and catch up comfortably.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Yes, mid-season enrollment is available depending on class availability. We’ll help you find the right fit and catch up comfortably."
                question="Can I join in the middle of a season?"
              ></FaqQuestion>

               <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Class fees vary based on style, duration, and frequency. Please see our classes and fees page for full details.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Class fees vary based on style, duration, and frequency. Please see our classes and fees page for full details."
                question="How much do classes cost?"
              ></FaqQuestion>

              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Yes! First-time students are welcome to take a trial class, for the price of one lesson. Contact us to schedule your trial.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Yes! First-time students are welcome to take a trial class, for the price of one lesson. Contact us to schedule your trial."
                question="Do you offer trial classes?"
              ></FaqQuestion>


              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        We do not offer refunds for missed classes, but makeup classes may be available. Cancellations due to unforeseen circumstances are handled on a case-by-case basis.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="We do not offer refunds for missed classes, but makeup classes may be available. Cancellations due to unforeseen circumstances are handled on a case-by-case basis."
                question="What is your refund policy?"
              ></FaqQuestion>

              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Yes! We host annual recitals and seasonal showcases where students can shine on stage and celebrate their hard work. We also aim to take part in regular community and charity showcases. Our past performances include meads magic, Eastbourne carnival, Eastbourne Pride, and many more!
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Yes! We host annual recitals and seasonal showcases where students can shine on stage and celebrate their hard work. We also aim to take part in regular community and charity showcases. Our past performances include meads magic, Eastbourne carnival, Eastbourne Pride, and many more!"
                question="Do students perform in recitals or showcases?"
              ></FaqQuestion>

              <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        While highly encouraged, recital participation is optional. We respect each dancer’s and family’s decision.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="While highly encouraged, recital participation is optional. We respect each dancer’s and family’s decision."
                question="Is performance participation mandatory?"
              ></FaqQuestion>

               <FaqQuestion
                text={
                  <Fragment>
                    <span className="home-text52">
                      <span>
                        Proper dance attire is required for each class. Dress codes vary by dance style, but wear something comfortable, that won’t get in the way of your dancing.
                      </span>
                      <br></br>
                      
                    </span>
                  </Fragment>
                }
                answer="Proper dance attire is required for each class. Dress codes vary by dance style, but wear something comfortable, that won’t get in the way of your dancing."
                question="What should my child wear to class?"
              ></FaqQuestion>
              


            </div>
          </div>
        </div>
      </div>
      <GoogleReviewCallout />
      <div>
        </div>
      <div className="home-footer">
        <Footer
          logo="Harmony Steps Dance Company "
          text={`© ${new Date().getFullYear()} HSDC, developed by Chanel Morgan.`}
        ></Footer>
      </div>
    </div>
  )
}

export default Home
