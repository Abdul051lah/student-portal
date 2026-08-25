import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

function AuthPage() {
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSignUp = mode === 'signup';

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setErrorMessage('');

    if (isSignUp && password.length < 8) {
      setErrorMessage('Use a password with at least 8 characters.');
      return;
    }

    setIsSubmitting(true);

    const { error } = isSignUp
      ? await signUp(fullName, email, password)
      : await signIn(email, password);

    setIsSubmitting(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    if (isSignUp) {
      setMessage(
        'Account created. Check your email and confirm your account before signing in.'
      );
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setMessage('');
    setErrorMessage('');
  }

  return (
    <main className="auth-page">
      <section className="auth-page__brand-panel">
        <div className="auth-page__brand">
          <div className="auth-page__logo">
            <i className="pi pi-graduation-cap" />
          </div>

          <span>EduPortal</span>
        </div>

        <div className="auth-page__hero">
          <p>YOUR ACADEMIC WORKSPACE</p>
          <h1>Everything you need to stay ahead.</h1>
          <span>
            Keep your courses, assignments, grades, and attendance in one secure
            place.
          </span>
        </div>

        <div className="auth-page__features">
          <span>
            <i className="pi pi-check-circle" />
            Track academic progress
          </span>
          <span>
            <i className="pi pi-check-circle" />
            Never miss a deadline
          </span>
          <span>
            <i className="pi pi-check-circle" />
            Secure student access
          </span>
        </div>
      </section>

      <section className="auth-page__form-panel">
        <div className="auth-card">
          <div className="auth-card__tabs" role="tablist" aria-label="Authentication">
            <button
              className={!isSignUp ? 'auth-tab auth-tab--active' : 'auth-tab'}
              type="button"
              onClick={() => switchMode('login')}
            >
              Sign in
            </button>

            <button
              className={isSignUp ? 'auth-tab auth-tab--active' : 'auth-tab'}
              type="button"
              onClick={() => switchMode('signup')}
            >
              Create account
            </button>
          </div>

          <div className="auth-card__heading">
            <h2>{isSignUp ? 'Create your account' : 'Welcome back'}</h2>
            <p>
              {isSignUp
                ? 'Start managing your academic journey.'
                : 'Sign in to access your student portal.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignUp && (
              <label>
                Full name
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Your full name"
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                minLength={isSignUp ? 8 : undefined}
                required
              />
              {isSignUp && <small>Use at least 8 characters.</small>}
            </label>

            {errorMessage && (
              <p className="auth-message auth-message--error" role="alert">
                {errorMessage}
              </p>
            )}

            {message && (
              <p className="auth-message auth-message--success" role="status">
                {message}
              </p>
            )}

            <button className="auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Please wait…'
                : isSignUp
                  ? 'Create account'
                  : 'Sign in'}
              {!isSubmitting && <i className="pi pi-arrow-right" />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default AuthPage;