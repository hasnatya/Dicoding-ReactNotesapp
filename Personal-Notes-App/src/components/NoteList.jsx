import React from 'react';
import NoteItem from './NoteItem';
import EmptyState from './EmptyState';

function NoteList({ notes, emptyTitle, emptyDescription }) {
  if (notes.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </div>
  );
}

export default NoteList;