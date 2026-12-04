import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import useNotes from '../hooks/useNotes.js';
import { useSearch } from '../contexts/SearchContext.jsx';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import { getArchivedNotes } from '../utils/network-data.js';

function HomePage() {
  const navigate = useNavigate();
  const { notes, loading, error } = useNotes();
  const { searchQuery } = useSearch();
  const { t, language } = useLanguage();

  const [archivedNotes, setArchivedNotes] = useState([]);
  const [archiveLoading, setArchiveLoading] = useState(true);

  useEffect(() => {
    const fetchArchivedNotes = async () => {
      setArchiveLoading(true);

      const response = await getArchivedNotes();

      if (!response.error) {
        setArchivedNotes(response.data);
      } else {
        setArchivedNotes([]);
      }

      setArchiveLoading(false);
    };

    fetchArchivedNotes();
  }, []);

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return true;

    const title = String(note.title ?? '').toLowerCase();
    const body = String(note.body ?? '').toLowerCase();

    return title.includes(query) || body.includes(query);
  });

  const recentNotes = filteredNotes.slice(0, 6);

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
      <section className="welcome-section">
        <div>
          <span className="eyebrow">{t('personalSpace')}</span>

          <h2>
            {t('goodAfternoon')} <span>👋</span>
          </h2>

          <p>{t('whatsOnMind')}</p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate('/notes/new')}
        >
          + {t('newNote')}
        </button>
      </section>

      <section className="stats-grid">
        <article className="stat-card stat-card--purple">
          <span className="stat-icon">✦</span>

          <div>
            <strong>{loading ? '—' : notes.length}</strong>
            <span>{t('totalNotes')}</span>
          </div>
        </article>

        <article className="stat-card stat-card--peach">
          <span className="stat-icon">▣</span>

          <div>
            <strong>
              {archiveLoading ? '—' : archivedNotes.length}
            </strong>

            <span>{t('archived')}</span>
          </div>
        </article>

        <article className="stat-card stat-card--yellow">
          <span className="stat-icon">♡</span>

          <div>
            <strong>
              {loading ? '—' : recentNotes.length}
            </strong>

            <span>{t('recentNotes')}</span>
          </div>
        </article>
      </section>

      <section className="notes-section">
        <div className="section-heading">
          <div>
            <h3>{t('myNotesTitle')}</h3>
            <p>{t('myNotesDescription')}</p>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => navigate('/notes')}
          >
            {t('viewAll')} →
          </button>
        </div>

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

        {!loading && !error && recentNotes.length > 0 && (
          <section className="notes-grid">
            {recentNotes.map((note) => (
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
      </section>
    </AppLayout>
  );
}

export default HomePage;