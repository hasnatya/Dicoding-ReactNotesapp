import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AppLayout from '../components/layout/AppLayout.jsx';
import useInput from '../hooks/useInput.js';
import { addNote } from '../utils/network-data.js';

function AddNotePage() {
  const navigate = useNavigate();

  const [title, onTitleChange] = useInput('');
  const [body, onBodyChange] = useInput('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

    setLoading(true);
    setError('');

    const response = await addNote({
      title: title.trim(),
      body: body.trim(),
    });

    if (response.error) {
      setError('Unable to save your note. Please try again.');
      setLoading(false);
      return;
    }

    navigate('/notes', { replace: true });
  };

  return (
    <AppLayout>
      <section className="editor-page">
        <div className="editor-header">
          <div>
            <span className="eyebrow">NEW THOUGHT</span>

            <h2>Create a note</h2>

            <p>
              Put your thoughts somewhere they can stay.
            </p>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            ← Go back
          </button>
        </div>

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
              disabled={loading}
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
              disabled={loading}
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
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save note'}
            </button>
          </div>
        </form>
      </section>
    </AppLayout>
  );
}

export default AddNotePage;