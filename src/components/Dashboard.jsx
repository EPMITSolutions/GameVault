import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext'; // 1. Importar hook de Auth
import { useGames } from '../hooks/useGames';      // 2. Importar hook de Games

// Asumo que tienes estos componentes, ajústalos a tu proyecto
import StatsCards from "./StatsCards";
import GameGrid from "./GameGrid";
import FilterTabs from "./FilterTabs";
import SearchBar from './SearchBar';
import Loader from './Loader'; // Un componente simple de carga

const Dashboard = () => {
  // 1. Obtener el usuario actual del Contexto
  const { currentUser } = useAuth();
  
  // 2. Obtener los juegos del usuario con el hook (pasando el ID)
  // Los datos se cargarán y actualizarán automáticamente
  const { games, loading, error } = useGames(currentUser?.uid);

  // 3. Estados locales para los filtros (controlados en el cliente)
  const [statusFilter, setStatusFilter] = useState('Todos'); // 'Todos', 'Completado', 'Jugando', etc.
  const [searchTerm, setSearchTerm] = useState('');

  // 4. Calcular estadísticas (derivadas) con useMemo
  // Esto solo se recalcula si el array 'games' cambia
  const stats = useMemo(() => {
    const total = games.length;
    const completed = games.filter(g => g.status === 'Completado').length;
    
    // Usar (g.hours || 0) para evitar errores si 'hours' es undefined
    const totalHours = games.reduce((acc, g) => acc + (Number(g.hours) || 0), 0);
    
    const ratedGames = games.filter(g => g.rating > 0);
    const avgRating = ratedGames.length
      ? (ratedGames.reduce((acc, g) => acc + (g.rating || 0), 0) / ratedGames.length).toFixed(1)
      : 0;

    return { total, completed, totalHours, avgRating };
  }, [games]);

  // 5. Aplicar filtros (derivados) con useMemo
  // Esta es la lista que realmente se renderizará
  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesStatus = (statusFilter === 'Todos') || (game.status === statusFilter);
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [games, statusFilter, searchTerm]); // Recalcula si cambia cualquiera de estos

  // --- Renderizado ---

  if (loading) {
    return <Loader />; // Muestra un spinner mientras carga el auth o los juegos
  }

  if (error) {
    return <p>Error al cargar los juegos. Inténtalo de nuevo más tarde.</p>;
  }

  return (
    <div className="dashboard-container">
      {/* Componentes de UI:
        - StatsCards recibe los 'stats' calculados.
        - FilterTabs/SearchBar actualizan los estados 'statusFilter' y 'searchTerm'.
        - GameGrid recibe los 'filteredGames' para mostrar.
      */}
      
      <StatsCards 
        totalGames={stats.total}
        completedGames={stats.completed}
        hoursPlayed={stats.totalHours}
        avgRating={stats.avgRating}
      />
      
      <div className="filters-container">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterTabs currentFilter={statusFilter} onChangeFilter={setStatusFilter} />
      </div>

      <GameGrid games={filteredGames} />
    </div>
  );
};

export default Dashboard;