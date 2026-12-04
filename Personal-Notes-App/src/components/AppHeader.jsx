import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <NavLink to="/" className="brand">
          <span className="brand-icon">✦</span>
          <div>
            <h1>My Notes</h1>
            <p>Personal knowledge space</p>
          </div>
        </NavLink>

        <nav className="navigation" aria-label="Navigasi utama">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (
                  isActive ? 'nav-link active' : 'nav-link'
                )}
                end
              >
                Catatan
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/archives"
                className={({ isActive }) => (
                  isActive ? 'nav-link active' : 'nav-link'
                )}
              >
                Arsip
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;