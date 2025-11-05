import { useState, useEffect } from 'react';
import { auth } from '../firebase'; // Ajusta la ruta a tu firebase.js
import { onAuthStateChanged } from 'firebase/auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Esta función "escucha" los cambios de auth
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Limpia el "oyente" cuando el componente se desmonta
    return () => unsubscribe();
  }, []);

  return { user, loading };
};