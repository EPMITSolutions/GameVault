import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../../src/firebase.js'; // Asegúrate que la ruta a tu config sea correcta
import { onAuthStateChanged } from 'firebase/auth';

// 1. Crear el Contexto
const AuthContext = createContext();

// 2. Crear un hook personalizado para consumir el contexto
// (en lugar de usar useContext(AuthContext) en cada componente)
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Crear el Proveedor (Provider)
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // Estado de carga para el auth

  useEffect(() => {
    // onAuthStateChanged es el observador de Firebase
    // Se ejecuta al cargar y cada vez que el estado del auth cambia
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user); // Será 'null' si no está logueado, o el objeto 'user' si lo está
      setLoading(false);
    });

    // Limpieza al desmontar
    return unsubscribe;
  }, []); // El array vacío asegura que solo se ejecute una vez

  // Los 'values' que todo componente "hijo" podrá consumir
  const value = {
    currentUser,
  };

  // No renderizamos la app hasta que sepamos si el usuario está logueado o no
  // Esto evita "parpadeos" en las rutas protegidas
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};