// Asegúrate de que las rutas de importación sean correctas
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx'; // <-- 1. IMPORTAR
import { useAuth } from './context/AuthContext.jsx';     // <-- 1. IMPORTAR

import LoginPage from './components/LoginPage.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import Dashboard from './components/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import './index.css';

/**
 * Componente para rutas que SÓLO deben ver los usuarios NO logueados
 * (como Login y Register). Si el usuario ya está logueado,
 * lo redirige al Dashboard.
 */
function GuestRoute({ children }) {
  const { currentUser } = useAuth();
  
  // Si hay un usuario, redirige al dashboard. Si no, muestra el componente (Login/Register)
  return currentUser ? <Navigate to="/dashboard" replace /> : children;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. ENVOLVER TODA LA APP CON EL PROVIDER */}
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* --- Rutas solo para invitados (no logueados) --- */}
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

          {/* --- Rutas Protegidas (solo para logueados) --- */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* --- Ruta Raíz --- */}
          {/* 3. Redirige la ruta raíz (/) a /dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Puedes añadir una ruta 404 aquí si quieres */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);