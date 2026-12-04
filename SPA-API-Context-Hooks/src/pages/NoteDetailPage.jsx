import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AppLayout from '../components/layout/AppLayout.jsx';
import {
  archiveNote,
  deleteNote,
  getNote,
  unarchiveNote,
} from '../utils/network-data.js';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromArchive = location.state?.from === 'archive';

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [archiveLoading, setArchiveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      setError('');

      const response = await getNote(id);

      if (response.error) {
        setError('Unable to load this note.');
      } else {
        setNote(response.data);
      }

      setLoading(false);
    };

    fetchNote();
  }, [id]);

  const handleArchive = async () => {
    if (!note) return;

    setArchiveLoading(true);
    setError('');

    const response = note.archived
      ? await unarchiveNote(id)
      : await archiveNote(id);

    if (response.error) {
      setError(
        note.archived
          ? 'Unable to unarchive this note. Please try again.'
          : 'Unable to archive this note. Please try again.'
      );

      setArchiveLoading(false);
      return;
    }

    setNote(response.data);
    setArchiveLoading(false);

    // Dari My Notes → Archive → kembali ke My Notes
    if (!note.archived && !fromArchive) {
      navigate('/notes', { replace: true });
      return;
    }

    // Dari Archive → Unarchive → tetap di Archive
    if (fromArchive && note.archived) {
      navigate('/archive', { replace: true });
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this note?'
    );

    if (!confirmed) return;

    setDeleteLoading(true);
    setError('');

    const response = await deleteNote(id);

    if (response.error) {
      setError('Unable to delete this note. Please try again.');
      setDeleteLoading(false);
      return;
    }

    navigate('/notes', { replace: true });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <AppLayout>
      <section className="detail-page">
        {loading && (
          <div className="empty-state">
            <div className="loading-spinner"></div>

            <h3>Loading your note...</h3>

            <p>Just a moment while we open your thought.</p>
          </div>
        )}

        {!loading && error && !note && (
          <div className="empty-state">
            <div className="empty-state__illustration">!</div>

            <h3>Something went wrong</h3>

            <p>{error}</p>

            <button
              type="button"
              className="primary-button"
              onClick={() =>
                navigate(fromArchive ? '/archive' : '/notes')
              }
            >
              Back to notes
            </button>
          </div>
        )}

        {!loading && note && (
          <>
            <div className="detail-header">
              <button
                type="button"
                className="text-button"
                onClick={() =>
                  navigate(fromArchive ? '/archive' : '/notes')
                }
              >
                ← Back to notes
              </button>

              <div className="detail-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => navigate(`/notes/${id}/edit`)}
                >
                  Edit note
                </button>

                <button
                  type="button"
                  className="archive-button"
                  onClick={handleArchive}
                  disabled={archiveLoading || deleteLoading}
                >
                  {archiveLoading
                    ? 'Saving...'
                    : note.archived
                      ? 'Unarchive note'
                      : 'Archive note'}
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={handleDelete}
                  disabled={deleteLoading || archiveLoading}
                >
                  {deleteLoading ? 'Deleting...' : 'Delete note'}
                </button>
              </div>
            </div>

            {error && (
              <div className="detail-error">
                <span>!</span>
                <p>{error}</p>
              </div>
            )}

            <article className="note-detail-card">
              <div className="note-detail-meta">
                <span className="note-card__icon">♡</span>

                <span>
                  Created {formatDate(note.createdAt)}
                </span>
              </div>

              <h2>{note.title}</h2>

              <div className="note-detail-body">
                {note.body.split('\n').map((paragraph, index) => (
                  <p key={index}>
                    {paragraph || '\u00A0'}
                  </p>
                ))}
              </div>
            </article>
          </>
        )}
      </section>
    </AppLayout>
  );
}

export default NoteDetailPage;