import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LogOut,
  Menu,
  X,
  Link2,
  Layers,
  Database,
  Shield,
  Wrench,
  Sun,
  Moon,
} from 'lucide-react';
import { applyTheme, getInitialTheme } from '../utils/theme';

const LayoutHeader = ({ title, user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => getInitialTheme());
  const location = useLocation();

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navItems = [
    { to: '/', label: 'UTM Builder', icon: Wrench },
    { to: '/links', label: 'Gespeicherte Links', icon: Link2 },
    { to: '/library', label: 'Kampagnen-Bibliothek', icon: Layers },
    { to: '/manage', label: 'Partner, Messen & Katalog', icon: Database },
  ];

  if (user?.role === 'admin') {
    navItems.push({ to: '/admin', label: 'Admin: Nutzer', icon: Shield });
  }

  return (
    <>
      <header className="bg-[var(--card-background)] border-b border-[var(--border-color)] py-4 px-4 transition-colors">
        <div className="container flex justify-between items-center gap-4">
          <Link
            to="/"
            className="text-xl sm:text-2xl font-bold text-[var(--text-color)] hover:text-[var(--primary-color)] transition-colors whitespace-nowrap"
          >
            {title}
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs md:text-sm text-[var(--text-muted)]">
              {user.name} ({user.role})
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="icon flex items-center gap-1.5 text-xs px-2.5 py-2"
              title={theme === 'dark' ? 'Zum Bright Theme wechseln' : 'Zum Dark Theme wechseln'}
              aria-label={theme === 'dark' ? 'Zum Bright Theme wechseln' : 'Zum Dark Theme wechseln'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span className="hidden md:inline">{theme === 'dark' ? 'Bright' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="danger icon"
              title="Abmelden"
              aria-label="Abmelden"
            >
              <LogOut size={17} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="icon"
              title="Menü"
              aria-label="Menü"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-20"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className={`menu ${menuOpen ? 'menu-open' : ''}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
          <span className="text-sm font-semibold text-[var(--text-muted)]">Navigation</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="icon"
            aria-label="Menü schließen"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-3 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`menu-item rounded-lg flex items-center gap-3 ${
                  active ? 'bg-[var(--primary-color)] text-white hover:bg-[var(--primary-hover)]' : ''
                }`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-3 mt-3 border-t border-[var(--border-color)] space-y-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="menu-item rounded-lg text-left w-full flex items-center gap-3"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              <span>{theme === 'dark' ? 'Bright Theme aktivieren' : 'Dark Theme aktivieren'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLogout();
              }}
              className="menu-item rounded-lg text-left text-[var(--error-color)] w-full flex items-center gap-3"
            >
              <LogOut size={17} />
              <span>Abmelden</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LayoutHeader;
