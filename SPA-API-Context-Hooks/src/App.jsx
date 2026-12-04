import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import NotesPage from './pages/NotesPage.jsx';
import AddNotePage from './pages/AddNotePage.jsx';
import NoteDetailPage from './pages/NoteDetailPage.jsx';
import ArchivePage from './pages/ArchivePage.jsx';
import EditNotePage from './pages/EditNotePage.jsx';

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notes"
        element={
          <ProtectedRoute>
            <NotesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notes/new"
        element={
          <ProtectedRoute>
            <AddNotePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notes/:id/edit"
        element={
          <ProtectedRoute>
            <EditNotePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notes/:id"
        element={
          <ProtectedRoute>
            <NoteDetailPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/archive"
        element={
          <ProtectedRoute>
            <ArchivePage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;