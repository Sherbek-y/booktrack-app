import React from 'react';
import PropTypes from 'prop-types';
function Header({ onAddNewBookClick }) {
  // JSX for the header will go here
return (
  <header className="app-header">
    <h1>BookTrack</h1>
    <button type="button"  className="add-book-btn" onClick={onAddNewBookClick}> Add New Book
      </button>
  </header>
);
Header.propTypes = {
  onAddNewBookClick: PropTypes.func.isRequired,
};
}
export default Header;
