import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AppLayout from '../components/layout/AppLayout.jsx';
import useInput from '../hooks/useInput.js';
import { getNote } from '../utils/network-data.js';

function EditNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, onTitleChange] = useInput('');
  const [body, onBodyChange] = useInput('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      setError('');

      const response = await getNote(id);

      if (response.error) {
        setError('Unable to load this note.');
        setLoading(false);
        return;
      }

      onTitleChange({
        target: {
          value: response.data.title,
        },
      });

      onBodyChange({
        target: {
          value: response.data.body,
        },
      });

      setLoading(false);
    };

    fetchNote();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Please give your note a title.');
      return;
    }

    if (!body.trim()) {
      setError('Please write something in your note.');
      return;
    }

    setSaving(true);
    setError('');

    // API Dicoding belum menyediakan endpoint update note.
    setError(
      'Edit is ready, but this API does not support updating notes yet.'
    );

    setSaving(false);
  };

  return (
    <AppLayout>
      <section className="editor-page">
        <div className="editor-header">
          <div>
            <span className="eyebrow">EDIT THOUGHT</span>

            <h2>Edit note</h2>

            <p>
              Update your thought and keep it just the way you want.
            </p>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => navigate(-1)}
            disabled={loading || saving}
          >
            ← Go back
          </button>
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="loading-spinner"></div>

            <h3>Loading your note...</h3>

            <p>We're opening your thought.</p>
          </div>
        ) : (
          <form className="note-editor" onSubmit={handleSubmit}>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="title">Title</label>

              <input
                id="title"
                type="text"
                value={title}
                onChange={onTitleChange}
                placeholder="Give your note a title..."
                maxLength={80}
                disabled={saving}
              />

              <span className="character-count">
                {title.length}/80
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="body">Your note</label>

              <textarea
                id="body"
                value={body}
                onChange={onBodyChange}
                placeholder="What's on your mind?"
                rows="12"
                maxLength={1000}
                disabled={saving}
              />

              <span className="character-count">
                {body.length}/1000
              </span>
            </div>

            <div className="editor-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => navigate(-1)}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </form>
        )}
      </section>
    </AppLayout>
  );
}

export default EditNotePage;