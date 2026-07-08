// Simulación de un servicio de reportes (sin backend real). Expone un pequeño roster
// de usuarios de ejemplo agrupados por perfil, y conteos deterministas por tipo de
// transacción, para poder filtrar el gráfico del Dashboard en cascada:
// Total de transacciones > Perfil > Usuario.

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const ROLES = [
  { value: 'administrador', label: 'Administrador' },
  { value: 'supervisor', label: 'Supervisor' },
  { value: 'agente', label: 'Agente' },
];

export const USER_ROSTER = [
  { id: 'T00001', name: 'Prueba 1 Usuario', role: 'administrador' },
  { id: 'T00007', name: 'Renato Paredes', role: 'administrador' },
  { id: 'T00002', name: 'Prueba 2 Supervisor', role: 'supervisor' },
  { id: 'T00006', name: 'Lucía Fernández', role: 'supervisor' },
  { id: 'T00003', name: 'Prueba 3 Agente', role: 'agente' },
  { id: 'T00004', name: 'Carla Mendoza', role: 'agente' },
  { id: 'T00005', name: 'Jorge Salinas', role: 'agente' },
  { id: 'T00008', name: 'Diana Castillo', role: 'agente' },
];

export const TRANSACTION_METRICS = [
  { key: 'bloqueos', label: 'Bloqueos ejecutados', color: '#E4425A' },
  { key: 'desbloqueos', label: 'Desbloqueos ejecutados', color: '#22C55E' },
  { key: 'enlaces', label: 'Enlaces de validación generados', color: '#14B8A6' },
  { key: 'abonos', label: 'Abonos Procesados', color: '#3B82F6' },
  { key: 'debitos', label: 'Débitos Procesados', color: '#F97316' },
  { key: 'pines', label: 'Reseteos de PIN', color: '#6C2C91' },
];

function seededCount(seedStr, min, max) {
  const sum = [...seedStr].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return min + (sum % (max - min + 1));
}

const USER_STATS = USER_ROSTER.reduce((acc, u) => {
  const stats = {};
  TRANSACTION_METRICS.forEach((m, idx) => {
    stats[m.key] = seededCount(`${u.id}-${m.key}-${idx}`, 2, 34);
  });
  acc[u.id] = stats;
  return acc;
}, {});

export function getUsersByRole(role) {
  return USER_ROSTER.filter((u) => u.role === role);
}

// level: 'total' | 'perfil' | 'usuario'
export async function getTransactionStats({ level, role, userId }) {
  await wait(400);

  let users = USER_ROSTER;
  if (level === 'perfil' && role) {
    users = users.filter((u) => u.role === role);
  } else if (level === 'usuario' && userId) {
    users = users.filter((u) => u.id === userId);
  }

  const totals = {};
  TRANSACTION_METRICS.forEach((m) => {
    totals[m.key] = 0;
  });
  users.forEach((u) => {
    const stats = USER_STATS[u.id] || {};
    TRANSACTION_METRICS.forEach((m) => {
      totals[m.key] += stats[m.key] || 0;
    });
  });

  return { totals, userCount: users.length };
}
