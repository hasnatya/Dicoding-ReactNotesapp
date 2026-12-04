import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import useNotes from '../hooks/useNotes.js';
import { useSearch } from '../contexts/SearchContext.jsx';
import { useLanguage } from '../contexts/LanguageContext.jsx';

function NotesPage() {
  const navigate = useNavigate();
  const { notes, loading, error } = useNotes();
  const { searchQuery } = useSearch();
  const { t, language } = useLanguage();

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return true;

    const title = String(note.title ?? '').toLowerCase();
    const body = String(note.body ?? '').toLowerCase();

    return title.includes(query) || body.includes(query);
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(
      language === 'id' ? 'id-ID' : 'en-US',
      {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      },
    );
  };

  return (
    <AppLayout>
      <section className="page-header">
        <div>
          <span className="eyebrow">{t('collection')}</span>

          <h2>{t('myNotesTitle')}</h2>

          <p>{t('allThoughts')}</p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate('/notes/new')}
        >
          + {t('newNote')}
        </button>
      </section>

      {loading && (
        <div className="empty-state">
          <div className="loading-spinner"></div>

          <h3>{t('loadingNotes')}</h3>

          <p>{t('loadingNotes')}</p>
        </div>
      )}

      {!loading && error && (
        <div className="empty-state">
          <div className="empty-state__illustration">!</div>

          <h3>{t('somethingWrong')}</h3>

          <p>{error}</p>
        </div>
      )}

      {!loading && !error && notes.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__illustration">✎</div>

          <h3>{t('noNotes')}</h3>

          <p>
            {language === 'id'
              ? 'Koleksimu sedang menunggu pikiran pertamamu.'
              : 'Your collection is waiting for its first thought.'}
            <br />
            {language === 'id'
              ? 'Mulai menulis kapan pun inspirasi datang.'
              : 'Start writing whenever inspiration strikes.'}
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() => navigate('/notes/new')}
          >
            {t('createNote')}
          </button>
        </div>
      )}

      {!loading &&
        !error &&
        notes.length > 0 &&
        filteredNotes.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__illustration">⌕</div>

            <h3>{t('noNotesFound')}</h3>

            <p>
              {t('searchNotFound')}
              <br />
              "{searchQuery}".
            </p>
          </div>
        )}

      {!loading && !error && filteredNotes.length > 0 && (
        <section className="notes-grid">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              className="note-card"
              onClick={() => navigate(`/notes/${note.id}`)}
            >
              <div className="note-card__top">
                <span className="note-card__icon">♡</span>

                <span className="note-card__date">
                  {formatDate(note.createdAt)}
                </span>
              </div>

              <h4>{note.title}</h4>

              <p>{note.body}</p>
            </article>
          ))}
        </section>
      )}
    </AppLayout>
  );
}

export default NotesPage;