import React from 'react';

function SearchBar({ keyword, onKeywordChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-notes">Cari catatan</label>

      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>

        <input
          id="search-notes"
          type="search"
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)}
          placeholder="Cari berdasarkan judul..."
          aria-label="Cari catatan berdasarkan judul"
        />
      </div>
    </div>
  );
}

export default SearchBar;