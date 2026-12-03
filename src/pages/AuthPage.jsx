import { useState } from 'react';
import { api } from '../api.js';

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    isNotificationEnabled: true,
  });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) =>
    setForm({
      ...form,
      [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    });

  const switchMode = (next) => {
    setMode(next);
    setError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);
    try {
      if (mode === 'register') {
        await api.register(form);
        setNotice('Cuenta creada. Ahora inicia sesión.');
        setMode('login');
      } else {
        const userId = await api.login({
          email: form.email,
          password: form.password,
        });
        onLogin({ userId, email: form.email });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isRegister = mode === 'register';

  return (
    <div className="auth">
      <div className="auth-hero">
        <div className="brand big">
          <span className="drop" aria-hidden="true" />
          AguaFix
        </div>
        <p>
          Reporta fugas de agua en la vía pública con una foto. El equipo de
          mantenimiento del municipio recibe el aviso al instante.
        </p>
      </div>

      <form className="card auth-card" onSubmit={handleSubmit}>
        <div className="segmented">
          <button
            type="button"
            className={!isRegister ? 'active' : ''}
            onClick={() => switchMode('login')}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={isRegister ? 'active' : ''}
            onClick={() => switchMode('register')}
          >
            Crear cuenta
          </button>
        </div>

        {isRegister && (
          <label>
            Nombre
            <input value={form.name} onChange={update('name')} required />
          </label>
        )}
        <label>
          Correo
          <input
            type="email"
            value={form.email}
            onChange={update('email')}
            autoComplete="email"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={form.password}
            onChange={update('password')}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
          />
        </label>
        {isRegister && (
          <label className="check">
            <input
              type="checkbox"
              checked={form.isNotificationEnabled}
              onChange={update('isNotificationEnabled')}
            />
            Quiero recibir notificaciones
          </label>
        )}

        {error && <p className="alert error">{error}</p>}
        {notice && <p className="alert ok">{notice}</p>}

        <button className="primary" disabled={loading}>
          {loading ? 'Enviando…' : isRegister ? 'Crear cuenta' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
