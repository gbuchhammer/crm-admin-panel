'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Bell, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageTitleContext } from '../../context/PageTitleContext';
import { MOCK_NOTIFICATIONS } from '../../lib/mockNotifications';
import './Header.css';

export default function Header() {
  const { user } = useAuth();
  const { title } = usePageTitleContext();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/clientes?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="app-header">
      <h1 className="app-header__title">{title}</h1>

      <div className="app-header__right">
        <form className="app-header__search" onSubmit={handleSearchSubmit}>
          <Search size={16} className="app-header__search-icon" />
          <input
            type="text"
            placeholder="Buscar…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="app-header__notif" ref={notifRef}>
          <button
            type="button"
            className="app-header__icon-btn"
            onClick={() => setNotifOpen((v) => !v)}
            aria-haspopup="true"
            aria-expanded={notifOpen}
            aria-label="Alertas"
          >
            <Bell size={18} />
            {MOCK_NOTIFICATIONS.length > 0 && <span className="app-header__dot" />}
          </button>

          {notifOpen && (
            <div className="app-header__notif-dropdown" role="menu">
              <div className="app-header__notif-header">Alertas</div>
              <ul>
                {MOCK_NOTIFICATIONS.map((n) => (
                  <li key={n.id}>
                    <p>{n.text}</p>
                    <span>{n.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="app-header__user-static">
          <span className="app-header__avatar">
            <UserRound size={16} strokeWidth={2} />
          </span>
          <span className="app-header__user-info">
            <span className="app-header__user-name">{user.name}</span>
            <span className="app-header__user-role">{user.roleLabel}</span>
          </span>
        </div>
      </div>
    </header>
  );
}
