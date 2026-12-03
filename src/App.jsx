import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import NewReportPage from './pages/NewReportPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import UsersPage from './pages/UsersPage.jsx';

const SESSION_KEY = 'aguafix-session';

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

const TABS = [
  { id: 'reports', label: 'Reportes' },
  { id: 'new', label: 'Nuevo reporte' },
  { id: 'users', label: 'Usuarios' },
];

export default function App() {
  const [session, setSession] = useState(loadSession);
  const [tab, setTab] = useState('reports');

  const handleLogin = (newSession) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    } catch {
      // sin almacenamiento: la sesión vive solo en memoria
    }
    setSession(newSession);
    setTab('reports');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // nada que limpiar
    }
    setSession(null);
  };

  if (!session) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="drop" aria-hidden="true" />
          AguaFix
        </div>
        <nav className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? 'tab active' : 'tab'}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="session">
          <span>{session.email}</span>
          <button className="link" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </header>

      <main className="content">
        {tab === 'reports' && <ReportsPage onNew={() => setTab('new')} />}
        {tab === 'new' && <NewReportPage onCreated={() => setTab('reports')} />}
        {tab === 'users' && <UsersPage />}
      </main>
    </div>
  );
}
