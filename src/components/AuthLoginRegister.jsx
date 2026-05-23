import { useState } from 'react';
import { GraduationCap, LogIn, UserRoundPlus } from 'lucide-react';

const initialForm = {
  name: '',
  email: 'teacher@example.com',
  password: '123456',
  role: 'teacher',
};

export function AuthLoginRegister({ services, onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    try {
      const user =
        mode === 'login'
          ? services.apiService.login(form.email, form.password)
          : services.apiService.register({
              name: form.name,
              email: form.email,
              password: form.password,
              role: form.role,
            });

      onAuthenticated(user);
    } catch (authError) {
      setError(authError.message);
      services.notifyService.error(authError.message);
    }
  };

  return (
    <section className="auth-panel" aria-label="Authentication">
      <div className="panel-title">
        <GraduationCap size={30} aria-hidden="true" />
        <div>
          <p className="eyebrow">Auth login register</p>
          <h2>{mode === 'login' ? 'Sign in' : 'Create account'}</h2>
        </div>
      </div>

      <div className="segmented-control" role="tablist" aria-label="Authentication mode">
        <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
          Login
        </button>
        <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
          Register
        </button>
      </div>

      <form className="stacked-form" onSubmit={handleSubmit}>
        {mode === 'register' && (
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
          </label>
        )}

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>

        {mode === 'register' && (
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </label>
        )}

        {error && <p className="form-error">{error}</p>}

        <button className="primary-button" type="submit">
          {mode === 'login' ? <LogIn size={18} aria-hidden="true" /> : <UserRoundPlus size={18} aria-hidden="true" />}
          {mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>

      <div className="demo-users">
        <strong>Demo users</strong>
        <span>teacher@example.com / 123456</span>
        <span>student@example.com / 123456</span>
      </div>
    </section>
  );
}
