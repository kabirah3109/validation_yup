
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { auth, googleProvider,githubProvider } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);
import { sendPasswordResetEmail } from 'firebase/auth'; // 👈 Add this import

const handleForgotPassword = async () => {
  const email = prompt("Please enter your email address:");
  if (!email) return;

  try {
    await sendPasswordResetEmail(auth, email);
    alert(`Password reset email sent to ${email}! Check your inbox.`);
  } catch (err) {
    console.error(err);
    alert("Error sending password reset email: " + err.message);
  }
};

const AuthForm = () => {
  const { currentUser } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();



const onSubmit = async (data) => {
  setError('');
  setLoading(true);
  try {
    if (isLogin) {
      await signInWithEmailAndPassword(auth, data.email, data.password);
    } else {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
    }
    reset();
  } catch (err) {
    console.error(err);
    if (err.code === 'auth/email-already-in-use') {
      setError('This email is already registered. Please log in instead.');
      setIsLogin(true);
    } else if (err.code === 'auth/invalid-credential') {
      setError('Invalid email or password. Please check your credentials and try again.');
    } else if (err.code === 'auth/user-not-found') {
      setError('No account found with this email. Please sign up.');
      setIsLogin(false);
    } else {
      setError(err.message);
    }
  }
  setLoading(false);
};
  // Google Sign In
 const handleGoogleSignIn = async () => {
  setError('');
  setLoading(true);
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    console.error("Google Sign-In Error:", err);
    // Only show error if it's NOT "popup-closed-by-user"
    if (err.code !== 'auth/popup-closed-by-user') {
      setError('Google sign-in failed: ' + err.message);
    }
    // If user closed popup, just reset loading — don't show error
  } finally {
    setLoading(false); // 👈 ALWAYS reset loading state
  }
};
  // GitHub Sign In
const handleGitHubSignIn = async () => {
  setError('');
  setLoading(true);
  try {
    await signInWithPopup(auth, githubProvider);
  } catch (err) {
    console.error(err);
    // Only show error if it's NOT "popup-closed-by-user"
    if (err.code !== 'auth/popup-closed-by-user') {
      setError('GitHub sign-in failed: ' + err.message);
    }
    // If user closed popup, just do nothing (or show a toast if you want)
  }
  setLoading(false);
};
  // Sign Out
  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  if (currentUser) {
    return (
      <div style={styles.container}>
        <h2 style={styles.heading}>Welcome, {currentUser.displayName || currentUser.email}!</h2>
        {currentUser.photoURL && (
          <img
            src={currentUser.photoURL}
            alt="Profile"
            style={styles.avatar}
          />
        )}
        <button onClick={handleSignOut} style={styles.button} disabled={loading}>
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>{isLogin ? 'Log In' : 'Sign Up'}</h2>
      
      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="email" style={styles.label}>Email</label>
          <input
            id="email"
            type="email"
            {...register('email', { required: 'Email is required' })}
            style={styles.input}
            placeholder="youremail@gmail.com"
          />
          {errors.email && <p style={styles.error}>{errors.email.message}</p>}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="password" style={styles.label}>Password</label>
          <input
            id="password"
            type="password"
            {...register('password', { required: 'Password is required' })}
            style={styles.input}
            placeholder=""
          />
          {errors.password && <p style={styles.error}>{errors.password.message}</p>}
        </div>

{isLogin && (
  <p style={{ textAlign: 'right', marginTop: '5px' }}>
    <button
      type="button"
      onClick={handleForgotPassword}
      style={{
        background: 'none',
        border: 'none',
        color: '#3182ce',
        cursor: 'pointer',
        fontSize: '0.9rem',
        padding: 0,
        textDecoration: 'underline',
      }}
    >
      Forgot Password?
    </button>
  </p>
)}
        <button
          type="submit"
          disabled={loading}
          style={styles.button}
        >
          {loading ? 'Processing...' : isLogin ? 'Log In' : 'Sign Up'}
        </button>
        <button
  onClick={handleGitHubSignIn}
  disabled={loading}
  style={{
    ...styles.button,
    backgroundColor: '#24292e', // GitHub black
    marginTop: '15px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  }}
>
  {loading ? 'Processing...' : <> <GitHubIcon /> Sign in with GitHub</>}
</button>
      </form>

      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        style={{ ...styles.button, backgroundColor: '#db4437', marginTop: '15px' }}
      >
        {loading ? 'Processing...' : 'Sign in with Google'}
      </button>


      <p style={styles.toggle} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
      </p>
    </div>
    
  );
};

const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '30px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  heading: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontWeight: '600',
    color: '#34495e',
  },
  input: {
    padding: '12px',
    fontSize: '1rem',
    border: '2px solid #bdc3c7',
    borderRadius: '8px',
    outline: 'none',
  },
  error: {
    color: '#e74c3c',
    fontSize: '0.9rem',
    marginTop: '5px',
  },
  button: {
    padding: '14px',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    backgroundColor: '#3498db',
  },
  toggle: {
    textAlign: 'center',
    color: '#3498db',
    cursor: 'pointer',
    marginTop: '20px',
    fontWeight: '500',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
    margin: '20px auto',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
};

export default AuthForm;