import { useState, useEffect } from 'react';
import { db } from '../../src/firebase'; // Asegúrate que la ruta sea correcta
import { collection, query, where, onSnapshot } from 'firebase/firestore';

export const useGames = (userId) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si no hay userId, no hagas nada (ej. el usuario está deslogueado)
    if (!userId) {
      setLoading(false);
      setGames([]); // Limpiamos los juegos si el usuario cierra sesión
      return;
    }

    setLoading(true);

    try {
      // 1. Definir la referencia a la colección
      const gamesCollection = collection(db, 'games');
      
      // 2. Crear la consulta (query)
      const q = query(
        gamesCollection,
        where('userId', '==', userId)
        // Puedes añadir más, como: orderBy('rating', 'desc')
      );

      // 3. Suscribirse a los cambios en tiempo real con onSnapshot
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const gamesData = [];
        querySnapshot.forEach((doc) => {
          // doc.data() son los datos, doc.id es el ID del documento
          gamesData.push({ id: doc.id, ...doc.data() });
        });
        setGames(gamesData);
        setLoading(false);
      }, 
      // Manejo de errores de onSnapshot
      (err) => {
        console.error("Error al obtener juegos: ", err);
        setError(err);
        setLoading(false);
      });

      // 4. La función de limpieza que se ejecuta al desmontar el componente
      // Esto cancela la suscripción de onSnapshot para evitar fugas de memoria
      return () => unsubscribe();

    } catch (err) {
      console.error(err);
      setError(err);
      setLoading(false);
    }
    
  }, [userId]); // Este hook se re-ejecutará si el 'userId' cambia

  // 5. Devolver el estado
  return { games, loading, error };
};