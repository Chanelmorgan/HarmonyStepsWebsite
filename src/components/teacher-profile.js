import React from 'react'

import PropTypes from 'prop-types'

import './teacher-profile.css'

const TeacherProfile = (props) => {
  return (
    <section className={`teacher-profile-layout349 thq-section-padding ${props.rootClassName} `} aria-label="Meet the teachers">
      <div className="teacher-profile-max-width thq-section-max-width">
        <div className="teacher-profile-image-container">
          <img
            alt={props.feature1ImageAlt}
            src={props.feature1ImageSrc}
            className="teacher-profile-placeholder-image"
          />
        </div>
        <div className="teacher-profile-content">
          <div className="teacher-profile-section-title">
            {props.feature1Title ?? <h3 className="teacher-profile-text2 thq-heading-2">Meet the coach</h3>}
            <div className="teacher-profile-content1">
              {props.feature1Description ?? (
                    <p className="teacher-profile-text3">
                      Hi there! I’m Coach Jamie, and I’m excited to be here with you. At 22,
                      I’ve had the chance to dive into my passions for cheerleading, dancing, and musical theater. My journey began with cheerleading,
                      where I learned the importance of teamwork and high-energy routines. 
                      This passion naturally led me to dancing, where I could express myself through movement and rhythm.

Musical theater also holds a special place in my heart. Performing on stage has taught me so much about blending vocal skills with dramatic flair. I’m thrilled to bring all these experiences into coaching, and I’m here to help you explore your own talents and reach new heights.
                    </p>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

TeacherProfile.defaultProps = {
  rootClassName: '',
  feature1Title: undefined,
  feature1ImageAlt: 'ME Image',
  feature1ImageSrc: '/about-me.jpeg',
  feature1Description: undefined,
  feature2Title: undefined,
  feature2ImageAlt: 'Coach Image',
  feature2ImageSrc: 'coach-alex.jpeg',
  feature2Description: undefined,
}

TeacherProfile.propTypes = {
  rootClassName: PropTypes.string,
  feature1Title: PropTypes.element,
  feature1ImageAlt: PropTypes.string,
  feature1ImageSrc: PropTypes.string,
  feature1Description: PropTypes.element,
  feature2Title: PropTypes.element,
  feature2ImageAlt: PropTypes.string,
  feature2ImageSrc: PropTypes.string,
  feature2Description: PropTypes.element,
}

export default TeacherProfile
