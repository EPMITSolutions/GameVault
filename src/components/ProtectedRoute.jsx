import React from 'react';
import { useAuth } from '../context/AuthContext'; // Ajusta la ruta si es necesario
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // Si NO hay usuario, redirige a la página de login
    return <Navigate to="/login" replace />;
  }

  // Si SÍ hay usuario, muestra el componente (ej. <AppLayout />)
  return children;
};

export default ProtectedRoute;