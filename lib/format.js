export function formatCurrency(value) {
  return new Intl.NumberFormat('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
    value || 0
  );
}

export function formatCelular(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 9) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return value;
}

export function formatDate(isoDate) {
  if (!isoDate) return '—';
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
}

// "Maria Fernanda Quispe Rojas" -> "Maria F. Quispe"
export function shortName(fullName) {
  const parts = (fullName || '').trim().split(/\s+/);
  if (parts.length < 3) return fullName;
  const [first, second, third] = parts;
  return `${first} ${second[0]}. ${third}`;
}

// "Maria Fernanda Quispe Rojas" -> "MQ"
export function initials(fullName) {
  const parts = (fullName || '').trim().split(/\s+/);
  if (parts.length === 0) return '—';
  const a = parts[0]?.[0] || '';
  const b = parts[2]?.[0] || parts[1]?.[0] || '';
  return (a + b).toUpperCase();
}
