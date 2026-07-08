import { LayoutGrid, Users, Settings } from 'lucide-react';

// Navegación principal del sidebar.
export const MAIN_MENU_ITEMS = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutGrid,
    roles: ['administrador', 'supervisor', 'agente'],
  },
  {
    key: 'clientes',
    label: 'Clientes',
    path: '/clientes',
    icon: Users,
    roles: ['administrador', 'supervisor', 'agente'],
  },
];

// Sección inferior del sidebar (separada visualmente de la navegación principal).
// "Cerrar Sesión" no es una ruta: se resuelve con la acción logout() del AuthContext.
export const BOTTOM_MENU_ITEMS = [
  {
    key: 'configuracion',
    label: 'Configuración',
    path: '/configuracion',
    icon: Settings,
    roles: ['administrador'],
  },
];

export function getMenuForRole(role, items = MAIN_MENU_ITEMS) {
  return items.filter((item) => item.roles.includes(role));
}
