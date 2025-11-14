// En: src/components/Dashboard.jsx (o src/pages/Dashboard.jsx)

import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext'; 
import { useGames } from '../hooks/useGames';      
import './Dashboard.css'; // ¡Importante!
import StatsCards from './StatsCards'; 
import GameGrid from './GameGrid';
import FilterTabs from './FilterTabs';
import SearchBar from './SearchBar';
import Loader from './Loader';

const Dashboard = () => {
  // --- 1. LÓGICA Y ESTADO ---
  const { currentUser } = useAuth();
  // Esta línea ahora es segura gracias al arreglo en AuthContext
  const { games, loading, error } = useGames(currentUser?.uid);

  const [statusFilter, setStatusFilter] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // --- 2. LÓGICA DE ESTADÍSTICAS (Corregida) ---
  const stats = useMemo(() => {
    const total = games.length;
    const completed = games.filter(g => g.status === 'completado').length;
    const totalHours = games.reduce((acc, g) => acc + (Number(g.playtime) || 0), 0);
    const ratedGames = games.filter(g => g.rating > 0);
    const avgRating = ratedGames.length
      ? (ratedGames.reduce((acc, g) => acc + (g.rating || 0), 0) / ratedGames.length).toFixed(1)
      : 0;
    return { total, completed, totalHours, avgRating };
  }, [games]);

  // --- 3. LÓGICA DE FILTRADO (Corregida) ---
  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const status = (game.status || '').toLowerCase();
      const filter = statusFilter.toLowerCase();
      const matchesStatus = (filter === 'todos') || (status === filter);
      const matchesSearch = (game.name || '').toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [games, statusFilter, searchTerm]);

  // --- 4. RENDERIZADO ---
  if (loading) return <Loader />;
  if (error) return <p>Error al cargar juegos: {error.message}</p>;

  // --- 5. JSX (Usando tu Dashboard.css) ---
  return (
    <>
      <div className="main-header">
        <div>
          <h2>Mi Colección</h2>
          <p>Gestiona tus videojuegos favoritos</p>
        </div>
        <button className="add-game-btn">+ Agregar Juego</button>
      </div>
      
      <StatsCards 
        totalGames={stats.total}
        completedGames={stats.completed}
        hoursPlayed={stats.totalHours}
        avgRating={stats.avgRating}
      />
      
      <div className="search-section">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>

      <FilterTabs 
        currentFilter={statusFilter} 
        onChangeFilter={setStatusFilter} 
      />

      {/* 👇 ¡ARREGLO! Ya no necesitamos pasar 'userId' */}
      <GameGrid games={filteredGames} />
    </>
  );
};

export default Dashboard;