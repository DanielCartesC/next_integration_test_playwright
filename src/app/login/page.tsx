'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/infrastructure/store/auth.store';
import styles from './login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();
  
  const { login, isLoading, error, isAuthenticated, clearError } = useAuthStore();

  useEffect(() => {
    // Limpiar error al montar el componente
    clearError();

    // Verificar si ya está autenticado (solo una vez)
    const checkAuth = () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        router.replace('/');
      } else {
        setIsChecking(false);
      }
    };

    // Pequeño delay para evitar race conditions
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [router, clearError]);

  useEffect(() => {
    // Redirigir después de login exitoso
    if (isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ email, password });
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  // Mostrar loading mientras se verifica la autenticación
  if (isChecking) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Cargando...
      </div>
    );
  }

  return (
    <div className={styles.container} data-testid="login-page">
      <div className={styles.loginBox}>
        <div className={styles.header}>
          <h1>Iniciar Sesión</h1>
          <p>Ingresa tus credenciales para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu.email@ejemplo.com"
              className={styles.input}
              data-testid="email-input"
              disabled={isLoading}
              autoComplete="email"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={styles.input}
              data-testid="password-input"
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className={styles.errorMessage} data-testid="error-message">
              {error}
            </div>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            data-testid="login-button"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>¿Olvidaste tu contraseña?</p>
          <p className={styles.testInfo}>
            <small>
              <strong>Usuario de prueba:</strong><br />
              Email: test.user@example.com<br />
              Contraseña: TestPassword123
            </small>
          </p>
        </div>
      </div>
    </div>
  );
}
