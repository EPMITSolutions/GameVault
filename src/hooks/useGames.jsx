// En: src/hooks/useGames.jsx
import { useState, useEffect } from 'react';
import { db } from '../firebase.js'; 
import { collection, query, onSnapshot } from 'firebase/firestore'; // No necesitamos 'where'

export const useGames = (userId) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setGames([]);
      return;
    }

    setLoading(true);

    try {
      // 1. 👇 ¡AQUÍ ESTÁ EL CAMBIO!
      // Construimos la ruta a la sub-colección: 'usuarios/{userId}/juegos'
      const gamesCollection = collection(db, 'usuarios', userId, 'juegos');
      
      // 2. Crear la consulta (query)
      // 👇 ¡YA NO NECESITAMOS EL 'WHERE'!
      // El path '.../usuarios/{userId}/...' ya filtra por usuario.
      const q = query(gamesCollection);

      // 3. Suscribirse a los cambios
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const gamesData = [];
        querySnapshot.forEach((doc) => {
          gamesData.push({ id: doc.id, ...doc.data() });
        });
        setGames(gamesData);
        setLoading(false);
      }, 
      (err) => {
        console.error("Error al obtener juegos: ", err);
        setError(err); // <-- Aquí es donde probablemente veas el error de permisos
        setLoading(false);
      });

      return () => unsubscribe();

    } catch (err) {
      console.error(err);
      setError(err);
      setLoading(false);
    }
    
  }, [userId]); 

  return { games, loading, error };
};