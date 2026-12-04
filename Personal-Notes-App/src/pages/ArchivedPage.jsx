import React from 'react';
import { Link } from 'react-router-dom';
import NoteList from '../components/NoteList';
import { getArchivedNotes } from '../utils/local-data';

function ArchivePage() {
  const archivedNotes = getArchivedNotes();

  return (
    <main>
      <section className="page-heading">
        <div>
          <p className="eyebrow">ARCHIVE</p>
          <h2>Catatan Arsip</h2>
          <p className="page-description">
            Catatan yang tidak sedang digunakan tetap tersimpan di sini.
          </p>
        </div>

        <div className="note-counter">
          <strong>{archivedNotes.length}</strong>
          <span>catatan arsip</span>
        </div>
      </section>

      <NoteList
        notes={archivedNotes}
        emptyTitle="Arsip kosong"
        emptyDescription="Belum ada catatan yang diarsipkan."
      />

      <div className="archive-back">
        <Link to="/" className="secondary-button">
          ← Lihat catatan aktif
        </Link>
      </div>
    </main>
  );
}

export default ArchivePage;