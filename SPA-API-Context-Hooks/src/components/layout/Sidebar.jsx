import { NavLink, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  const isArchiveDetail =
    location.pathname.startsWith('/notes/') &&
    location.state?.from === 'archive';

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="brand-mark">N</div>

        <div>
          <h1>Noto</h1>
          <span>little thoughts</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        <p className="sidebar__label">Workspace</p>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-item ${isActive ? 'nav-item--active' : ''}`
          }
        >
          <span>⌂</span>
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/notes"
          className={({ isActive }) =>
            `nav-item ${
              isActive && !isArchiveDetail
                ? 'nav-item--active'
                : ''
            }`
          }
        >
          <span>✦</span>
          <span>My Notes</span>
        </NavLink>

        <NavLink
          to="/archive"
          className={({ isActive }) =>
            `nav-item ${
              isActive || isArchiveDetail
                ? 'nav-item--active'
                : ''
            }`
          }
        >
          <span>□</span>
          <span>Archive</span>
        </NavLink>
      </nav>

      <div className="sidebar__bottom">
        <div className="sidebar__quote">
          <span>✿</span>
          <p>
            A small space for
            <br />
            big thoughts.
          </p>
        </div>

        <div className="sidebar__profile">
          <div className="avatar">H</div>

          <div>
            <strong>Guest</strong>
            <span>Personal space</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;