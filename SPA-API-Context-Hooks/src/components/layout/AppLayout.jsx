import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="app-main">
        <Header />

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppLayout;