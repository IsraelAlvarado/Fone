import { Navigate, Route, Routes } from 'react-router-dom';
import { Navigation } from './components/Navigation.tsx';
import { Configuration } from './pages/Configuration.tsx';
import { History } from './pages/History.tsx';
import { Practice } from './pages/Practice.tsx';
import { Songs } from './pages/Songs.tsx';

export function App() {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="app-main">
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Practice />} />
            <Route path="/canciones" element={<Songs />} />
            <Route path="/historial" element={<History />} />
            <Route path="/configuracion" element={<Configuration />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
