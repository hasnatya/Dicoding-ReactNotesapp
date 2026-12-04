import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import parser from 'html-react-parser';

import {
  archiveNote,
  deleteNote,
  editNote,
  getNote,
  unarchiveNote,
} from '../utils/local-data';

import { showFormattedDate } from '../utils';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(() => getNote(id));
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note?.title || '');
  const [editBody, setEditBody] = useState(note?.body || '');

  if (!note) {
    return (
      <main className="not-found-page">
        <div className="not-found-content">
          <span className="not-found-code">404</span>
          <h2>Catatan tidak ditemukan</h2>
          <p>
            Catatan dengan ID tersebut tidak tersedia.
          </p>
          <Link to="/" className="primary-button">
            Kembali ke catatan
          </Link>
        </div>
      </main>
    );
  }

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Hapus catatan "${note.title}"?`,
    );

    if (!confirmed) {
      return;
    }

    deleteNote(note.id);
    navigate(note.archived ? '/archives' : '/');
  };

  const handleArchiveToggle = () => {
    if (note.archived) {
      unarchiveNote(note.id);
    } else {
      archiveNote(note.id);
    }

    const updatedNote = getNote(note.id);
    setNote(updatedNote);
  };

  const handleEdit = () => {
    if (!editTitle.trim()) {
      alert('Judul catatan tidak boleh kosong.');
      return;
    }

    editNote({
      id: note.id,
      title: editTitle.trim(),
      body: editBody,
    });

    setNote(getNote(note.id));
    setIsEditing(false);
  };

  return (
    <main className="detail-page">
      <div className="detail-topbar">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Kembali
        </button>

        <span className={note.archived ? 'status archived' : 'status'}>
          {note.archived ? 'Diarsipkan' : 'Aktif'}
        </span>
      </div>

      {!isEditing ? (
        <>
          <article className="detail-card">
            <p className="eyebrow">
              {note.archived ? 'ARCHIVED NOTE' : 'PERSONAL NOTE'}
            </p>

            <h2 className="detail-page__title">{note.title}</h2>

            <p className="detail-page__createdAt">
              Dibuat pada {showFormattedDate(note.createdAt)}
            </p>

            <div className="detail-page__divider" />

            <div className="detail-page__body">
              {parser(note.body)}
            </div>
          </article>

          <div className="detail-page__action">
            <button
              type="button"
              className="action action-danger"
              onClick={handleDelete}
              aria-label="Hapus catatan"
              title="Hapus catatan"
            >
              🗑
            </button>

            <button
              type="button"
              className="action action-secondary"
              onClick={handleArchiveToggle}
              aria-label={note.archived ? 'Batal arsip' : 'Arsipkan'}
              title={note.archived ? 'Batal arsip' : 'Arsipkan'}
            >
              {note.archived ? '↩' : '⌑'}
            </button>

            <button
              type="button"
              className="action action-primary"
              onClick={() => setIsEditing(true)}
              aria-label="Edit catatan"
              title="Edit catatan"
            >
              ✎
            </button>
          </div>
        </>
      ) : (
        <section className="edit-section">
          <p className="eyebrow">EDIT NOTE</p>
          <h2>Edit Catatan</h2>

          <input
            className="edit-title-input"
            type="text"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            maxLength="100"
          />

          <textarea
            className="edit-body-input"
            value={editBody.replace(/<[^>]+>/g, '')}
            onChange={(event) => setEditBody(event.target.value)}
          />

          <div className="edit-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setEditTitle(note.title);
                setEditBody(note.body);
                setIsEditing(false);
              }}
            >
              Batal
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={handleEdit}
            >
              Simpan perubahan
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

export default DetailPage;