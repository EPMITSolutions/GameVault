// En: src/components/StatsCards.jsx
import React from 'react';

const StatsCards = ({ totalGames, completedGames, hoursPlayed, avgRating }) => {
  return (
    // 👇 Esta clase de tu CSS aplica el 'display: grid'
    <div className="stats-bar">
      
      <div className="stat-card">
        <div className="stat-icon icon-total">🎮</div>
        <div className="stat-info">
          <p>Total de juegos</p>
          <span>{totalGames}</span>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon icon-completed">🏆</div>
        <div className="stat-info">
          <p>Completados</p>
          <span>{completedGames}</span>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon icon-hours">🕒</div>
        <div className="stat-info">
          <p>Horas Totales</p>
          <span>{hoursPlayed}h</span>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon icon-rating">⭐</div>
        <div className="stat-info">
          <p>Promedio</p>
          <span>{avgRating}</span>
        </div>
      </div>

    </div>
  );
};

export default StatsCards;