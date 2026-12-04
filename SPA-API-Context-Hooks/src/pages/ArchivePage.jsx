import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout.jsx';
import { getArchivedNotes } from '../utils/network-data.js';
import { useSearch } from '../contexts/SearchContext.jsx';
import { useLanguage } from '../contexts/LanguageContext.jsx';

function ArchivePage() {
  const navigate = useNavigate();

  const { searchQuery } = useSearch();
  const { t, language } = useLanguage();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArchivedNotes = async () => {
      setLoading(true);
      setError('');

      const response = await getArchivedNotes();

      if (response.error) {
        setError('Unable to load your archived notes.');
        setNotes([]);
      } else {
        setNotes(response.data);
      }

      setLoading(false);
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
          <span className="eyebrow">{t('quietCorner')}</span>

          <h2>{t('archivedNotes')}</h2>

          <p>{t('archivedDescription')}</p>
        </div>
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
          <div className="empty-state__illustration">▣</div>

          <h3>{t('noArchived')}</h3>

          <p>
            {language === 'id'
              ? 'Catatan yang kamu arsipkan akan muncul di sini.'
              : 'Notes you archive will appear here.'}
            <br />
            {language === 'id'
              ? 'Arsipmu saat ini masih kosong.'
              : 'Your archive is currently empty.'}
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() => navigate('/notes')}
          >
            {t('backToNotes')}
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
              onClick={() =>
                navigate(`/notes/${note.id}`, {
                  state: { from: 'archive' },
                })
              }
            >
              <div className="note-card__top">
                <span className="note-card__icon">▣</span>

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

export default ArchivePage;