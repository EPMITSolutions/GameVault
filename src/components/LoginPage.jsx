import React, { useState } from 'react';
import { signInWithGoogle, loginWithEmail } from '../firebase';
import { Link, useNavigate } from 'react-router-dom';
import { GamepadIcon } from './Icons';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // --- Login con Google ---
  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      console.error('🔥 Error Google Login:', err);
      setError('Error al iniciar sesión con Google. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // --- Login con Email ---
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      console.error('🔥 Error Email Login:', err);
      if (err.code === 'auth/user-not-found') {
        setError('No existe ninguna cuenta con ese correo.');
      } else if (err.code === 'auth/wrong-password') {
        setError('La contraseña es incorrecta.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Correo inválido.');
      } else {
        setError('Error al iniciar sesión. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <GamepadIcon className="logo-icon" />
          </div>
          <h2>Welcome to GameVault</h2>
          <p>Sign in to continue</p>
        </div>

        <button
          className="btn-google"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <svg className="icon-sm" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 8.94C34.786 5.239 29.692 3 24 3C12.955 3 4 11.955 4 23s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
            <path fill="#FF3D00" d="M6.306 14.691c-1.339 2.592-2.106 5.56-2.106 8.711s.767 6.119 2.106 8.711l-5.011 3.84c-2.023-3.7-3.195-8.06-3.195-12.551s1.172-8.851 3.195-12.551l5.011 3.84z"></path>
            <path fill="#4CAF50" d="M24 48c5.692 0 10.786-1.739 14.802-4.94l-5.006-3.858C30.953 41.141 27.693 42 24 42c-4.486 0-8.529-1.954-11.231-5.04l-5.006 3.858C11.471 45.261 17.307 48 24 48z"></path>
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-4.486 0-8.529-1.954-11.231-5.04L7.769 34.81C11.471 41.261 17.307 44 24 44c7.43 0 13.68-3.342 17.892-8.601C42.666 31.64 43.5 28.1 43.5 24c0-1.897-.246-3.73-.689-5.488z"></path>
          </svg>
          {loading ? 'Loading...' : 'Continue with Google'}
        </button>

        <div className="divider">
          <hr />
          <span>OR</span>
          <hr />
        </div>

        <form className="auth-form" onSubmit={handleEmailLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-dark" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <a href="#">Forgot password?</a>
          <span> | </span>
          <Link to="/register">Need an account? Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
