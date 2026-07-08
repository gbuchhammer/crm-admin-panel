// Simulación de llamadas a un backend real (por ejemplo, tu BFF de NestJS).
// Reemplaza estas funciones por fetch/axios contra tus microservicios cuando
// tengas los endpoints disponibles — la forma de los datos ya queda definida aquí.

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildMovimientos(seed) {
  const base = [
    { tipo: 'ENVIO', concepto: 'Pago almuerzo', contraparte: 'Carlos Mendoza', op: '987123456', monto: -25 },
    { tipo: 'RECEPCION', concepto: 'Devolución pasaje', contraparte: 'Ana Torres', op: '912345678', monto: 10.5 },
    { tipo: 'RECARGA', concepto: 'Recarga BCP', contraparte: 'Cuenta Propia ****4589', op: '', monto: 500 },
    { tipo: 'ENVIO', concepto: 'Cuota grupo amigos', contraparte: 'Luis Salazar', op: '998877665', monto: -45 },
    { tipo: 'RECEPCION', concepto: 'Venta de entradas', contraparte: 'Diego Ramos', op: '911223344', monto: 80 },
    { tipo: 'ENVIO', concepto: 'Compra bazar', contraparte: 'Bodega San Martín', op: '999001122', monto: -18.5 },
    { tipo: 'RECARGA', concepto: 'Recarga Interbank', contraparte: 'Cuenta Propia ****7712', op: '', monto: 100 },
    { tipo: 'RECEPCION', concepto: 'Reembolso delivery', contraparte: 'Rappi Perú', op: '900112233', monto: 32.9 },
  ];
  const today = new Date('2024-05-28T00:00:00');
  return base.map((m, i) => {
    const fecha = new Date(today);
    fecha.setDate(fecha.getDate() - i * 2);
    return {
      id: `${seed}-mov-${i}`,
      fechaISO: fecha.toISOString().slice(0, 10),
      hora: `${String(9 + i).padStart(2, '0')}:${String((i * 13) % 60).padStart(2, '0')}:00`,
      tipo: m.tipo,
      concepto: m.concepto,
      contraparte: m.contraparte,
      operacion: m.op ? `OP-${9980000 + i * 37}` : `OP-${9970000 + i * 11}`,
      monto: m.monto,
      estado: 'CONFIRMADO',
    };
  });
}

const PROFILE_POOL = [
  {
    nombre: 'Guillermo Israel Buchhammer Palacios',
    dni: '72345678',
    celular: '987654321',
    correo: 'guillermo.buchhammer@email.com',
    nivelCuenta: 'Yape con cuenta IAM',
    fechaAlta: '12/05/2021',
    saldo: 1245.5,
    device: {
      deviceId: 'a1b2c3d4-e5f6-7890',
      estado: 'Activo',
      fechaActivacion: '12/05/2021 14:30:00',
      so: 'Android 13',
    },
    biometriaAnterior: { fecha: '12/05/2021', resultado: 'Exitosa', match: 98 },
  },
  {
    nombre: 'Juan Carlos Perez Alvarado',
    dni: '76543210',
    celular: '965123456',
    correo: 'juan.perez@email.com',
    nivelCuenta: 'Yape con Cuenta Smartlink',
    fechaAlta: '03/11/2020',
    saldo: 386.2,
    device: {
      deviceId: 'f4e5d6c7-b8a9-1234',
      estado: 'Activo',
      fechaActivacion: '03/11/2020 09:10:00',
      so: 'iOS 17',
    },
    biometriaAnterior: { fecha: '20/01/2024', resultado: 'Exitosa', match: 95 },
  },
  {
    nombre: 'Rosa Elena Torres Mamani',
    dni: '68912345',
    celular: '944556677',
    correo: 'rosa.torres@email.com',
    nivelCuenta: 'Yape con Cuenta IAM',
    fechaAlta: '22/01/2023',
    saldo: 58.9,
    device: {
      deviceId: '9c8b7a6d-5e4f-3210',
      estado: 'Inactivo',
      fechaActivacion: '22/01/2023 18:45:00',
      so: 'Android 14',
    },
    biometriaAnterior: null,
  },
];

// SELECCIONA un PERFIL ALEATORIO DEL MOCK
function pickProfile(seedValue) {
  const sum = [...seedValue].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PROFILE_POOL[sum % PROFILE_POOL.length];
}

export async function searchUser({ type, value, complemento = '' }) {
  await wait(1000);

  const clean = value.trim();
  if (!clean || clean.toLowerCase() === '12345678') {
    return { found: false };
  }

  const isCelular = type === 'celular';
  const profile = pickProfile(clean);
  const dni = isCelular ? profile.dni : clean;
  const celular = isCelular ? clean : profile.celular;

  return {
    found: true,
    data: {
      id: dni,
      nombre: profile.nombre,
      dni,
      complemento: isCelular ? '' : complemento.trim(),
      celular,
      correo: profile.correo,
      nivelCuenta: profile.nivelCuenta,
      fechaAlta: profile.fechaAlta,
      estado: 'ACTIVO',
      saldo: profile.saldo,
      movimientos: buildMovimientos(dni),
      device: profile.device,
      biometriaAnterior: profile.biometriaAnterior,
      totalMovimientos: 156,
    },
  };
}

export async function updateEmail({ documento, correo }) {
  await wait(500);
  return { ok: true, documento, correo };
}

export async function sendAccountStatement({ documento, correo }) {
  await wait(900);
  return { ok: true, documento, correo, fecha: new Date().toISOString() };
}

export const BLOCK_REASONS = ['FRAUDE', 'FATCA', 'ENAME CHECK', 'RETENCION JUDICIAL'];

export async function executeBlock({ documento, motivo, comentario }) {
  await wait(800);
  return { ok: true, documento, motivo, comentario, fecha: new Date().toISOString() };
}

export async function executeUnblock({ documento, comentario }) {
  await wait(800);
  return { ok: true, documento, comentario, fecha: new Date().toISOString() };
}

export async function generateBiometricLink({ documento }) {
  await wait(500);
  const token = Math.random().toString(36).slice(2, 10);
  return {
    url: `https://yape.pe/val/${token}`,
    documento,
    vigenciaMinutos: 15,
  };
}

export async function verifyBiometricLink({ url }) {
  await wait(1200);
  const roll = Math.random();
  if (roll < 0.15) return { url, status: 'pending' };
  if (roll < 0.8) return { url, status: 'success', match: 90 + Math.floor(Math.random() * 10) };
  return { url, status: 'failed' };
}

export const ABONO_CASUISTICAS = [
  'Devolución por cobro duplicado',
  'Compensación por error de sistema',
  'Devolución por reclamo comercial',
];

export const DEBITO_CASUISTICAS = [
  'Ajuste por fraude',
  'Reverso de abono indebido',
  'Cobro de comisión pendiente',
];

export async function processAbono({ documento, monto, numeroReclamo, fechaIncidencia, casuistica, comentarios }) {
  await wait(800);
  return {
    ok: true,
    documento,
    monto,
    numeroReclamo,
    fechaIncidencia,
    casuistica,
    comentarios,
    folio: `AB-${Math.floor(100000 + Math.random() * 900000)}`,
  };
}

export async function processDebito({ documento, monto, numeroReclamo, fechaIncidencia, casuistica, comentarios }) {
  await wait(800);
  return {
    ok: true,
    documento,
    monto,
    numeroReclamo,
    fechaIncidencia,
    casuistica,
    comentarios,
    folio: `DB-${Math.floor(100000 + Math.random() * 900000)}`,
  };
}

export async function executeResetPin({ documento }) {
  await wait(900);
  return { ok: true, documento, fecha: new Date().toISOString() };
}

// ---------------------------------------------------------------------------
// Configuración global
// ---------------------------------------------------------------------------

let notificationChannelState = { whatsappEnabled: true };

export async function getNotificationChannel() {
  await wait(400);
  return { ...notificationChannelState };
}

export async function updateNotificationChannel({ whatsappEnabled }) {
  await wait(700);
  notificationChannelState = { whatsappEnabled };
  return { ok: true, ...notificationChannelState };
}

export const ABONO_PROFILES = [
  { code: 'BXT', description: 'Abonos/Débitos Asesor BxT' },
  { code: 'SUP_BXT', description: 'Abonos/Débitos Supervisor BxT' },
  { code: 'AUX_PC', description: 'Abonos/Débitos Auxiliar Procesos Centrales' },
  { code: 'SUP_RCL', description: 'Abonos/Débitos Supervisor Reclamos' },
  { code: 'CONT', description: 'Abonos/Débitos Contabilidad' },
];

const abonoLimitsState = {
  BXT: { abonoUnitario: 500, abonoYaperoDia: 1500, abonoTotalDia: 10000, debitoUnitario: 300, debitoYaperoDia: 900, debitoTotalDia: 5000 },
  SUP_BXT: { abonoUnitario: 1000, abonoYaperoDia: 3000, abonoTotalDia: 20000, debitoUnitario: 600, debitoYaperoDia: 1800, debitoTotalDia: 10000 },
  AUX_PC: { abonoUnitario: 800, abonoYaperoDia: 2000, abonoTotalDia: 15000, debitoUnitario: 400, debitoYaperoDia: 1200, debitoTotalDia: 8000 },
  SUP_RCL: { abonoUnitario: 1200, abonoYaperoDia: 3500, abonoTotalDia: 25000, debitoUnitario: 700, debitoYaperoDia: 2000, debitoTotalDia: 12000 },
  CONT: { abonoUnitario: 2000, abonoYaperoDia: 5000, abonoTotalDia: 40000, debitoUnitario: 1500, debitoYaperoDia: 4000, debitoTotalDia: 30000 },
};

const abonoLimitsHistory = {
  BXT: { fecha: '24 Oct 2024', usuario: 'Admin_01' },
  SUP_BXT: { fecha: '18 Sep 2024', usuario: 'Admin_02' },
  AUX_PC: { fecha: '02 Ago 2024', usuario: 'Admin_01' },
  SUP_RCL: { fecha: '30 Jun 2024', usuario: 'Admin_03' },
  CONT: { fecha: '15 May 2024', usuario: 'Admin_01' },
};

export async function getAbonoLimits(profileCode) {
  await wait(350);
  return { ...abonoLimitsState[profileCode] };
}

export async function getAbonoLimitsHistory(profileCode) {
  await wait(200);
  return { ...abonoLimitsHistory[profileCode] };
}

export async function updateAbonoLimits(profileCode, limits) {
  await wait(800);
  abonoLimitsState[profileCode] = { ...limits };
  abonoLimitsHistory[profileCode] = {
    fecha: new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }),
    usuario: 'Tú',
  };
  return { ok: true, profileCode, limits: { ...limits } };
}
