import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useInput from '../hooks/useInput.js';
import { register as registerApi } from '../utils/network-data.js';
import { useAuth } from '../contexts/AuthContext.jsx';

function RegisterPage() {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      await registerApi({
        name,
        email,
        password,
      });

      navigate('/login', {
        replace: true,
        state: {
          message: 'Account created successfully. Please sign in.',
        },
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">N</div>
          <div>
            <h1>Noto</h1>
            <span>little thoughts</span>
          </div>
        </div>

        <div className="auth-heading">
          <span className="eyebrow">START WRITING</span>
          <h2>Create your account</h2>
          <p>A quiet little place to keep your thoughts organized.</p>
        </div>

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={onSubmitHandler} className="auth-form">
          <label htmlFor="name">
            Name
            <input
              id="name"
              type="text"
              value={name}
              onChange={onNameChange}
              placeholder="Your name"
              autoComplete="name"
            />
          </label>

          <label htmlFor="email">
            Email
            <input
              id="email"
              type="email"
              value={email}
              onChange={onEmailChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <label htmlFor="password">
            Password
            <input
              id="password"
              type="password"
              value={password}
              onChange={onPasswordChange}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
          </label>

          <label htmlFor="confirm-password">
            Confirm password
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
          </label>

          <button
            type="submit"
            className="primary-button auth-submit"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create account →'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;