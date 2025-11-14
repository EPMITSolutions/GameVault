// En: src/context/AuthContext.jsx

import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase.js'; // Asegúrate que la ruta sea correcta
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []); 

  const value = {
    currentUser,
  };

  // 👇 ¡¡¡ESTE ES EL ARREGLO!!! 👇
  // No renderizamos la app ('children') HASTA QUE la carga inicial
  // de Firebase (onAuthStateChanged) haya terminado.
  return (
    <AuthContext.Provider value={value}>
      {!loading && children} 
    </AuthContext.Provider>
  );
};