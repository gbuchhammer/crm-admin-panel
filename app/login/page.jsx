'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import LoginIllustration from '../../components/login/LoginIllustration';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!matricula.trim() || !password) {
      setError('Ingresa tu matrícula y contraseña.');
      return;
    }

    setLoading(true);
    // Simula la latencia de un servicio real de autenticación (Segurinet)
    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = login({ matricula, password });
    setLoading(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.push('/dashboard');
  };

  return (
    <div className={styles.page}>
      <LoginIllustration className={styles.illustration} />

      <div className={styles.cardWrap}>
        <form className={styles.card} onSubmit={handleSubmit}>
          <div className={styles.brandRow}>
            <div className={styles.logo} aria-hidden="true" />
          </div>
          <div className={styles.titleRow}>
            <h1>Sistema de administración de usuarios</h1>
            <span className={styles.titleBadge} aria-hidden="true" />
          </div>
          <div className={styles.divider} />

          <label className={styles.label} htmlFor="matricula">
            Matrícula
          </label>
          <input
            id="matricula"
            className={styles.input}
            type="text"
            placeholder="T00001"
            autoComplete="username"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
          />

          <label className={styles.label} htmlFor="password">
            Contraseña
          </label>
          <input
            id="password"
            className={styles.input}
            type="password"
            placeholder="••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <p className={styles.note}>Nota : Ingresa con tu usuario de Segurinet</p>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button className={styles.submit} type="submit" disabled={loading}>
            {loading ? (
              'Verificando…'
            ) : (
              <>
                <LogIn size={16} />
                Ingresar
              </>
            )}
          </button>

          <p className={styles.demoHint}>
            Demo: <strong>T00001</strong> (administrador) · <strong>T00002</strong>{' '}
            (supervisor) · <strong>T00003</strong> (agente) — contraseña{' '}
            <strong>123456</strong>
          </p>
        </form>
      </div>
    </div>
  );
}
