// Write your code here
// File: src/components/GoogleSuggestions/index.js
import React, {useState} from 'react'
import SuggestionItem from '../SuggestionItem'
import './index.css'

const GoogleSuggestions = props => {
  const {suggestionsList} = props
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearch = event => {
    setSearchInput(event.target.value)
  }

  const onClickSuggestion = suggestion => {
    setSearchInput(suggestion)
  }

  const searchResults = suggestionsList.filter(item =>
    item.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="google-suggestions-app">
      <div className="card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          className="logo"
        />
        <div className="search-container">
          <div className="input-wrapper">
            <img
              src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              alt="search icon"
              className="search-icon"
            />
            <input
              type="search"
              placeholder="Search Google"
              value={searchInput}
              onChange={onChangeSearch}
              className="search-input"
            />
          </div>
          <ul className="suggestions-list">
            {searchResults.map(each => (
              <SuggestionItem
                key={each.id}
                suggestionDetails={each}
                onClickSuggestion={onClickSuggestion}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default GoogleSuggestions


/* -------------------------------------------------- */
// File: src/components/GoogleSuggestions/index.css


/* -------------------------------------------------- */

/* -------------------------------------------------- */
