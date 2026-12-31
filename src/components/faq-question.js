import React from 'react'

import PropTypes from 'prop-types'

import './faq-question.css'

const FaqQuestion = (props) => {
  return (
    <details className="faq-question-container">
      <summary className="faq-question-text">{props.question}</summary>
      <div className="faq-question-answer">
        {props.answer || props.text || 'Please contact us and we’ll be happy to help.'}
      </div>
    </details>
  )
}

FaqQuestion.defaultProps = {
  question: 'What types of cars do you sell?',
  text: undefined,
  answer: undefined,
}

FaqQuestion.propTypes = {
  question: PropTypes.string,
  text: PropTypes.element,
  answer: PropTypes.string,
}

export default FaqQuestion
