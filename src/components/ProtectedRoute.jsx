import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './useAuth'; // Importa el nuevo hook

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // Muestra un 'Cargando...' mientras Firebase comprueba el usuario
    // Puedes poner un spinner o lo que quieras aquí
    return <div>Cargando sesión...</div>; 
  }

  if (!user) {
    // Si no hay usuario (y no está cargando), redirige al login
    return <Navigate to="/login" />;
  }

  // Si hay usuario, muestra el contenido (el Dashboard)
  return children;
};

export default ProtectedRoute;