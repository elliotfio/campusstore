import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Inscription KO');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-page max-w-md">
      <div className="card">
        <h1 className="mb-4 text-2xl font-semibold">Inscription</h1>

        {error && <p className="mb-4 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <form onSubmit={handleSubmit} className="grid gap-3">
          <input
            className="input"
            type="text"
            name="name"
            placeholder="Nom complet"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            type="password"
            name="password"
            placeholder="Mot de passe"
            minLength="6"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creation...' : 'Creer le compte'}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Deja inscrit ?{' '}
          <Link to="/login" className="font-medium text-brand-700">
            Connexion
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
