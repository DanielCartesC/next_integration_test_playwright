'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<any>({});

  useEffect(() => {
    // Verificar si el usuario está autenticado
    const token = localStorage.getItem('auth_token');
    if (!token) {
      router.replace('/login');
    } else {
      // Cargar datos del usuario
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setUserData(user);
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    setIsLoading(true);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    // Forzar redirección inmediata
    window.location.href = '/login';
  };

  // Mostrar loading mientras se verifica la autenticación
  if (isLoading) {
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
    <div className="container" data-testid="home-page">
      <header className="header">
        <h1>Bienvenido</h1>
        <button 
          onClick={handleLogout}
          className="logout-button"
          data-testid="logout-button"
        >
          Cerrar Sesión
        </button>
      </header>

      <main className="main">
        <div className="user-info">
          <h2>Información del Usuario</h2>
          <div className="info-item">
            <strong>Nombre:</strong> {userData.name || 'N/A'}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {userData.email || 'N/A'}
          </div>
          <div className="info-item">
            <strong>Rol:</strong> {userData.role || 'N/A'}
          </div>
        </div>

        <div className="routes-section">
          <h2>Rutas Disponibles</h2>
          <div className="routes-grid">
            <div className="route-card">
              <h3>Ruta 1</h3>
              <p>Zona Norte - 15 entregas pendientes</p>
            </div>
            <div className="route-card">
              <h3>Ruta 2</h3>
              <p>Zona Sur - 8 entregas pendientes</p>
            </div>
            <div className="route-card">
              <h3>Ruta 3</h3>
              <p>Zona Centro - 12 entregas pendientes</p>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 2rem;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e5e7eb;
        }

        .header h1 {
          font-size: 2rem;
          color: #1f2937;
        }

        .logout-button {
          padding: 0.75rem 1.5rem;
          background-color: #dc2626;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 500;
          transition: background-color 0.2s;
        }

        .logout-button:hover {
          background-color: #b91c1c;
        }

        .main {
          max-width: 1200px;
          margin: 0 auto;
        }

        .user-info {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 2rem;
        }

        .user-info h2 {
          margin-bottom: 1rem;
          color: #1f2937;
        }

        .info-item {
          padding: 0.75rem 0;
          border-bottom: 1px solid #f3f4f6;
        }

        .info-item:last-child {
          border-bottom: none;
        }

        .routes-section {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .routes-section h2 {
          margin-bottom: 1.5rem;
          color: #1f2937;
        }

        .routes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .route-card {
          padding: 1.5rem;
          background: #f9fafb;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          transition: transform 0.2s;
        }

        .route-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .route-card h3 {
          margin-bottom: 0.5rem;
          color: #2563eb;
        }

        .route-card p {
          color: #6b7280;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
}
