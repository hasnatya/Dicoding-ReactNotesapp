import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import NoteList from '../components/NoteList';
import { getActiveNotes } from '../utils/local-data';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get('keyword') || '';
  const activeNotes = getActiveNotes();

  const filteredNotes = activeNotes.filter((note) => (
    note.title.toLowerCase().includes(keyword.toLowerCase())
  ));

  const handleKeywordChange = (value) => {
    if (value.trim()) {
      setSearchParams({ keyword: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <main>
      <section className="page-heading">
        <div>
          <p className="eyebrow">PERSONAL KNOWLEDGE</p>
          <h2>Catatan Saya</h2>
          <p className="page-description">
            Simpan ide, pembelajaran, dan hal penting dalam satu tempat.
          </p>
        </div>

        <div className="note-counter">
          <strong>{activeNotes.length}</strong>
          <span>catatan aktif</span>
        </div>
      </section>

      <SearchBar
        keyword={keyword}
        onKeywordChange={handleKeywordChange}
      />

      {keyword && (
        <p className="search-result-info">
          Menampilkan hasil untuk <strong>"{keyword}"</strong>
        </p>
      )}

      <NoteList
        notes={filteredNotes}
        emptyTitle={keyword ? 'Catatan tidak ditemukan' : 'Tidak ada catatan'}
        emptyDescription={
          keyword
            ? 'Coba gunakan kata kunci lain.'
            : 'Belum ada catatan aktif yang tersimpan.'
        }
      />

      <div className="homepage__action">
        <Link
          to="/notes/new"
          className="action action-primary"
          aria-label="Tambah catatan baru"
          title="Tambah catatan baru"
        >
          +
        </Link>
      </div>
    </main>
  );
}

export default HomePage;