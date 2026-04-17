import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomePage from './pages/Home';

// ---------------------------------------------------------------------------
// NavItem — ítem de navegación lateral con estado activo automático
// ---------------------------------------------------------------------------
function NavItem({ to, icon, label, isSidebarOpen }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 transition-colors border-l-4 ${
        isActive
          ? 'bg-ui-active text-ink border-brand'
          : 'text-ink-soft border-transparent hover:bg-ui-active hover:text-ink'
      }`}
    >
      <div className="text-gray-600">
        {icon}
      </div>
      {isSidebarOpen && (
        <span className={`text-[13px] tracking-wide ${isActive ? 'font-bold' : 'font-semibold'}`}>
          {label}
        </span>
      )}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Layout — estructura principal: header + sidebar + main
// Reemplaza APP_NAME y agrega tus NavItems y Routes según el proyecto.
// ---------------------------------------------------------------------------
function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen bg-surface font-sans text-ink">

      {/* ── Header superior verde ── */}
      <header className="h-[48px] flex items-center justify-between px-3 shrink-0 shadow-sm z-20 bg-brand">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="text-white hover:bg-white/20 p-1.5 rounded transition-colors"
          >
            <MenuIcon fontSize="small" />
          </button>
          <Link to="/" className="text-white font-normal text-[17px] tracking-wide">
            {/* TODO: reemplaza con el nombre de tu aplicación */}
            Mi Aplicación Zaimella
          </Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* ── Sidebar izquierdo ── */}
        <aside
          className={`bg-surface-sidebar border-r border-ui transition-all duration-300 flex flex-col pt-3 shadow-[2px_0_5px_rgba(0,0,0,0.02)] z-10 ${
            isSidebarOpen ? 'w-[230px]' : 'w-16'
          }`}
        >
          <nav className="flex-1 overflow-y-auto flex flex-col gap-0">
            {/* TODO: agrega tus NavItems aquí */}
            <NavItem to="/" icon={<DashboardIcon fontSize="small" />} label="Inicio" isSidebarOpen={isSidebarOpen} />

            {/* Separador de sección */}
            {/* <div className="h-px bg-ui mx-4 my-2 opacity-50" /> */}
          </nav>
        </aside>

        {/* ── Área de contenido principal ── */}
        <main className="flex-1 overflow-y-auto bg-surface p-4">
          <Routes>
            {/* TODO: agrega tus rutas aquí */}
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
