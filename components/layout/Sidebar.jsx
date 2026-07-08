'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MAIN_MENU_ITEMS, BOTTOM_MENU_ITEMS, getMenuForRole } from '../../config/menuConfig';
import './Sidebar.css';

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return null;

  const mainItems = getMenuForRole(user.role, MAIN_MENU_ITEMS);
  const bottomItems = getMenuForRole(user.role, BOTTOM_MENU_ITEMS);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''}`}>
      <div className="sidebar__brand">
        <div className="sidebar__logo" aria-hidden="true">
          Y
        </div>
        <div className="sidebar__brand-text">
          <span className="sidebar__brand-name">Comapny YP Admin</span>
          <span className="sidebar__brand-subtitle">Gestión de Clientes</span>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Menú principal">
        <ul>
          {mainItems.map(({ key, label, path, icon: Icon }) => {
            const isActive = pathname === path || pathname?.startsWith(`${path}/`);
            return (
              <li key={key}>
                <Link
                  href={path}
                  className={`sidebar__link ${isActive ? 'is-active' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon size={19} strokeWidth={2} className="sidebar__icon" />
                  <span className="sidebar__label">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar__bottom">
        <ul>
          {bottomItems.map(({ key, label, path, icon: Icon }) => {
            const isActive = pathname === path || pathname?.startsWith(`${path}/`);
            return (
              <li key={key}>
                <Link
                  href={path}
                  className={`sidebar__link ${isActive ? 'is-active' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon size={19} strokeWidth={2} className="sidebar__icon" />
                  <span className="sidebar__label">{label}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              className="sidebar__link sidebar__logout"
              onClick={handleLogout}
              title={collapsed ? 'Cerrar Sesión' : undefined}
            >
              <LogOut size={19} strokeWidth={2} className="sidebar__icon" />
              <span className="sidebar__label">Cerrar Sesión</span>
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="sidebar__toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          <ChevronLeft size={16} className={collapsed ? 'is-flipped' : ''} />
          <span className="sidebar__label">Colapsar</span>
        </button>
      </div>
    </aside>
  );
}
