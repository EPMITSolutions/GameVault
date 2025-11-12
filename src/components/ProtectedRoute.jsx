import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // Redirige al login si no hay usuario
    return <Navigate to="/login" replace />;
  }

  return children; // Muestra el componente (Dashboard) si hay usuario
};

export default ProtectedRoute;