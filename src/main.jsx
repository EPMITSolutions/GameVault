import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Importa el AuthProvider
import { AuthProvider, useAuth } from './context/AuthContext';

// Importa tus componentes y páginas
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute'; // <-- El guardia
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Dashboard';

// Importa tu CSS
import './index.css';


// --- COMPONENTES DE LAYOUT Y RUTAS ---

/**
 * Ruta de invitado:
 * Si el usuario YA está logueado, lo redirige al /dashboard.
 */
function GuestRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? <Navigate to="/dashboard" replace /> : children;
}

/**
 * Layout principal (con Sidebar)
 */
function AppLayout() {
  return (
    <div className="collection-dashboard">
      <Sidebar />
      <main className="main-content">
        <Outlet /> {/* Aquí se renderizará el Dashboard */}
      </main>
    </div>
  );
}

// --- RENDERIZADO DE LA APP ---
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* --- Rutas de Invitado (Sin Sidebar) --- */}
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />

          {/* --- Rutas Protegidas (Con Sidebar) --- */}
          {/* 👇 ESTA ES LA RUTA RAÍZ 👇 */}
          <Route
            path="/"
            element={
              // Esta ruta está protegida. Si no estás logueado,
              // ProtectedRoute te enviará a /login
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            {/* Si estás logueado y vas a "/", te redirige a "/dashboard" */}
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            {/* ...otras rutas protegidas... */}
          </Route>
          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);