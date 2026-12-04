import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data';

function AddNotePage() {
  const navigate = useNavigate();
  const bodyRef = useRef(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const currentBody = bodyRef.current?.innerHTML || '';

    if (!trimmedTitle) {
      alert('Judul catatan tidak boleh kosong.');
      return;
    }

    if (!currentBody.replace(/<[^>]*>/g, '').trim()) {
      alert('Isi catatan tidak boleh kosong.');
      return;
    }

    addNote({
      title: trimmedTitle,
      body: currentBody,
    });

    navigate('/');
  };

  return (
    <main className="add-new-page">
      <form onSubmit={handleSubmit}>
        <div className="add-new-page__header">
          <div>
            <p className="eyebrow">NEW NOTE</p>
            <h2>Buat Catatan Baru</h2>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => navigate(-1)}
          >
            ← Kembali
          </button>
        </div>

        <div className="add-new-page__input">
          <input
            className="add-new-page__input__title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Judul catatan..."
            maxLength="100"
            autoFocus
          />

          <div className="editor-toolbar" aria-hidden="true">
            <span><strong>B</strong></span>
            <span><em>I</em></span>
            <span><u>U</u></span>
            <span>↵</span>
          </div>

          <div
            ref={bodyRef}
            className="add-new-page__input__body"
            data-placeholder="Tulis isi catatan di sini..."
            contentEditable
            suppressContentEditableWarning
            onInput={(event) => setBody(event.currentTarget.innerHTML)}
            role="textbox"
            aria-multiline="true"
          />
        </div>

        <div className="add-new-page__action">
          <button
            type="button"
            className="action action-secondary"
            onClick={() => navigate(-1)}
            aria-label="Batalkan"
            title="Batalkan"
          >
            ×
          </button>

          <button
            type="submit"
            className="action action-primary"
            aria-label="Simpan catatan"
            title="Simpan catatan"
          >
            ✓
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddNotePage;