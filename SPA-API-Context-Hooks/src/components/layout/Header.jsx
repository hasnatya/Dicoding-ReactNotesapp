import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import { useSearch } from '../../contexts/SearchContext.jsx';
import { useLanguage } from '../../contexts/LanguageContext.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';

function Header() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery } = useSearch();
  const { language, toggleLanguage } = useLanguage();
  const { authUser, logout } = useAuth();

  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setSearchQuery('');
    navigate('/login', { replace: true });
  };

  const userName = authUser?.name || 'User';
  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="app-header">
      <div className="mobile-brand">
        <div className="brand-mark">N</div>
        <span>Noto</span>
      </div>

      <div className="header-search">
        <span>⌕</span>

        <input
          type="search"
          placeholder="Search your notes..."
          aria-label="Search your notes"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>

        <button
          type="button"
          className="language-button"
          onClick={toggleLanguage}
          aria-label="Change language"
        >
          {language === 'en' ? 'ID' : 'EN'}
        </button>

        <div className="profile-wrapper">
          <button
            type="button"
            className="header-avatar"
            aria-label="User profile"
            onClick={() => setProfileOpen((open) => !open)}
          >
            {initial}
          </button>

          {profileOpen && (
            <div className="profile-menu">
              <div className="profile-menu__header">
                <div className="profile-menu__avatar">{initial}</div>

                <div>
                  <strong>{userName}</strong>
                  <span>{authUser?.email || 'Personal space'}</span>
                </div>
              </div>

              <div className="profile-menu__divider"></div>

              <button
                type="button"
                className="profile-menu__item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/notes');
                }}
              >
                <span>✦</span>
                My notes
              </button>

              <button
                type="button"
                className="profile-menu__item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/archive');
                }}
              >
                <span>□</span>
                Archive
              </button>

              <div className="profile-menu__divider"></div>

              <button
                type="button"
                className="profile-menu__logout"
                onClick={handleLogout}
              >
                <span>↪</span>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;