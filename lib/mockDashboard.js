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

// ---------------------------------------------------------------------------
// Dashboard con tarjetas resumen (zona principal) + detalle por tarjeta
// (zona secundaria), filtrable por período.
// ---------------------------------------------------------------------------

export const PERIODS = [
  { value: 'hoy', label: 'Hoy' },
  { value: 'ayer', label: 'Ayer' },
  { value: 'ultimos3', label: 'Últimos 3 días' },
  { value: 'ultimos7', label: 'Últimos 7 días' },
];

// Multiplicador aplicado a los valores "base" (que representan "Hoy") para
// simular cómo cambiarían los totales según el rango de fechas consultado.
const PERIOD_FACTOR = { hoy: 1, ayer: 0.85, ultimos3: 2.4, ultimos7: 5.1 };

function scale(base, period) {
  const factor = PERIOD_FACTOR[period] ?? 1;
  return Math.round(base * factor);
}

// Generador determinista (mismo índice → mismo número siempre) para poblar
// rosters de agentes sin tener que escribir decenas de filas a mano.
function seeded(i, salt, min, max) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  const frac = x - Math.floor(x);
  return Math.floor(min + frac * (max - min + 1));
}

const FIRST_NAMES = [
  'Ricardo', 'Sofia', 'Andrea', 'Carlos', 'Mariana', 'Jorge', 'Lucía', 'Ana',
  'Alejandro', 'Diego', 'Valeria', 'Renato', 'Camila', 'Fernando', 'Paola', 'Rosa',
];
const LAST_NAMES = [
  'Mendoza', 'Valdivia', 'Perez', 'Luna', 'Rojas', 'Paz', 'Torres', 'García',
  'Ramirez', 'Belén', 'Salazar', 'Castillo', 'Fernández', 'Quiroz', 'Vidal', 'Cárdenas',
];

function agentName(i) {
  return `${FIRST_NAMES[i % FIRST_NAMES.length]} ${LAST_NAMES[Math.floor(i / FIRST_NAMES.length) % LAST_NAMES.length]}`;
}

// ---- Tarjetas resumen (zona principal) ----

const CARD_BASE = {
  clientesAtendidos: 500,
  bloqueos: 4,
  desbloqueos: 2,
  enlaces: 11,
  abonos: 11,
  debitos: 7,
  reseteos: 5,
};

export async function getCardSummary(period) {
  await wait(300);
  return Object.fromEntries(Object.entries(CARD_BASE).map(([key, base]) => [key, scale(base, period)]));
}

// ---- Detalle: Bloqueos y Desbloqueos ----

export const BLOCK_CATEGORIES_BASE = [
  { key: 'ename', label: 'Ename / A. Nega.', icon: 'ShieldQuestion', bloqueos: 342, desbloqueos: 76 },
  { key: 'fatca', label: 'Fatca', icon: 'Landmark', bloqueos: 89, desbloqueos: 12 },
  { key: 'fraude', label: 'Fraude', icon: 'ShieldAlert', bloqueos: 521, desbloqueos: 145 },
  { key: 'retjud', label: 'Reten. Jud.', icon: 'Gavel', bloqueos: 156, desbloqueos: 34 },
  { key: 'normal', label: 'Normal', icon: 'ShieldCheck', bloqueos: 78, desbloqueos: 210 },
  { key: 'robo', label: 'Robo / Perd.', icon: 'Smartphone', bloqueos: 842, desbloqueos: 120 },
  { key: 'bajacta', label: 'Baja Cta.', icon: 'UserX', bloqueos: 213, desbloqueos: 45 },
  { key: 'opnorec', label: 'Op. no Rec.', icon: 'AlertCircle', bloqueos: 124, desbloqueos: 88 },
  { key: 'telfijo', label: 'Teléf. Fijo', icon: 'Phone', bloqueos: 45, desbloqueos: 12 },
  { key: 'monitfraude', label: 'Monit. Fraude', icon: 'Activity', bloqueos: 298, desbloqueos: 56 },
];

export async function getBlockCategories(period) {
  await wait(350);
  return BLOCK_CATEGORIES_BASE.map((c) => ({
    ...c,
    bloqueos: scale(c.bloqueos, period),
    desbloqueos: scale(c.desbloqueos, period),
  }));
}

const SECURITY_ROLES = ['Agente Senior', 'Líder de Fraude', 'Soporte N2', 'Agente Junior', 'Supervisor'];

export async function getSecurityAgents(period, count = 24) {
  await wait(400);
  return Array.from({ length: count }, (_, i) => ({
    id: `SEC-${i + 1}`,
    nombre: agentName(i),
    rol: SECURITY_ROLES[i % SECURITY_ROLES.length],
    bloqueos: scale(seeded(i, 1, 4, 90), period),
    desbloqueos: scale(seeded(i, 2, 4, 90), period),
  }));
}

// ---- Detalle: Enlaces de verificación ----

const LINK_ROLES = ['Soporte N2', 'Supervisor', 'Atención Digital', 'Soporte N1'];

export async function getLinkAgents(period, count = 42) {
  await wait(400);
  return Array.from({ length: count }, (_, i) => ({
    id: `LNK-${i + 1}`,
    nombre: agentName(i),
    rol: LINK_ROLES[i % LINK_ROLES.length],
    enlaces: scale(seeded(i, 3, 20, 260), period),
    estado: seeded(i, 4, 0, 4) === 0 ? 'INACTIVO' : 'ACTIVO',
  }));
}

// ---- Detalle: Abonos y Débitos ----

const MONEY_ROLES = ['Admin Senior', 'Analista', 'Tesorería', 'Auxiliar Contable'];

const MONEY_TOTALS_BASE = {
  montoAbonos: 124500,
  montoDebitos: 48230,
  transaccionesAbonos: 2450,
  transaccionesDebitos: 1120,
};

export async function getMoneyTotals(period) {
  await wait(300);
  return Object.fromEntries(Object.entries(MONEY_TOTALS_BASE).map(([key, base]) => [key, scale(base, period)]));
}

export async function getMoneyAgents(period, count = 45) {
  await wait(400);
  return Array.from({ length: count }, (_, i) => {
    const name = agentName(i);
    const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '.');
    return {
      id: `MNY-${i + 1}`,
      nombre: name,
      correo: `${slug}@yape.pe`,
      rol: MONEY_ROLES[i % MONEY_ROLES.length],
      transaccionesAbonos: seeded(i, 5, 1, 30),
      transaccionesDebitos: seeded(i, 6, 0, 20),
      montoAbonos: scale(seeded(i, 7, 500, 60000), period),
      montoDebitos: scale(seeded(i, 8, 200, 40000), period),
    };
  });
}

// ---- Detalle: Reseteos de PIN ----

const PIN_ROLES = ['Soporte Nivel 1', 'Supervisor Ops', 'Soporte Nivel 2'];

export async function getPinAgents(period, count = 24) {
  await wait(400);
  return Array.from({ length: count }, (_, i) => ({
    id: `AG-${9000 + i}`,
    nombre: agentName(i),
    rol: PIN_ROLES[i % PIN_ROLES.length],
    reseteos: scale(seeded(i, 9, 10, 220), period),
    variacion: seeded(i, 10, -15, 20),
    estado: seeded(i, 11, 0, 5) === 0 ? 'INACTIVO' : 'ACTIVO',
  }));
}

// ---------------------------------------------------------------------------
// Vista personal del perfil Agente (dashboard fijo del día, sin filtros)
// ---------------------------------------------------------------------------

export async function getAgentePersonalSummary() {
  await wait(300);
  return { clientesAtendidos: 12, bloqueos: 2, enlaces: 5, abonos: 4250, debitos: 1820 };
}

export async function getAgenteActividadReciente() {
  await wait(300);
  return [
    { id: 'A1', hora: '14:25', operacion: 'Abono Procesado', cliente: 'Ricardo Mendoza', monto: 450, estado: 'ok' },
    { id: 'A2', hora: '13:10', operacion: 'Bloqueo de Tarjeta', cliente: 'Ana Castillo', resultado: 'Seguridad Preventiva', estado: 'ok' },
    { id: 'A3', hora: '11:45', operacion: 'Generación de Enlace', cliente: 'Luis Paredes', resultado: 'Token #88219', estado: 'ok' },
    { id: 'A4', hora: '09:30', operacion: 'Débito Manual', cliente: 'Sofia Peña', monto: -120, estado: 'pendiente' },
  ];
}

export async function getAgenteLimiteDiario() {
  await wait(250);
  return { abonosAcum: 4250, abonosLimite: 5000, debitosAcum: 1820, debitosLimite: 3000 };
}

export async function getAgenteDistribucion() {
  await wait(250);
  return [
    { label: 'Abonos', pct: 45, color: '#6C2C91' },
    { label: 'Consultas', pct: 30, color: '#14B8A6' },
    { label: 'Bloqueos', pct: 25, color: '#E4425A' },
  ];
}
