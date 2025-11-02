// Write your code here
// File: src/components/SuggestionItem/index.js
import React from 'react'
import './index.css'

const SuggestionItem = props => {
  const {suggestionDetails, onClickSuggestion} = props
  const {suggestion} = suggestionDetails

  const onArrowClick = () => {
    onClickSuggestion(suggestion)
  }

  return (
    <li className="suggestion-item">
      <p className="suggestion-text">{suggestion}</p>
      <button
        type="button"
        className="arrow-button"
        onClick={onArrowClick}
        aria-label={`use ${suggestion}`}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow-img"
        />
      </button>
    </li>
  )
}

export default SuggestionItem

