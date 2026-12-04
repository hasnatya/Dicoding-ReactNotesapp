import React from 'react';
import { Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils';

function NoteItem({ note }) {
  return (
    <article className="note-item">
      <Link
        to={`/notes/${note.id}`}
        className="note-item__link"
        aria-label={`Buka catatan ${note.title}`}
      >
        <div className="note-item__top">
          <span className="note-item__badge">
            {note.archived ? 'Arsip' : 'Catatan'}
          </span>
        </div>

        <h3 className="note-item__title">{note.title}</h3>

        <p className="note-item__createdAt">
          {showFormattedDate(note.createdAt)}
        </p>

        <div className="note-item__body">
          {parser(note.body)}
        </div>

        <span className="note-item__read-more">
          Buka catatan →
        </span>
      </Link>
    </article>
  );
}

export default NoteItem;