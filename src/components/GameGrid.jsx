// En: src/components/GameGrid.jsx
import React from 'react';
import GameCard from './GameCard';

// 👇 1. ELIMINAR 'userId' de los props
const GameGrid = ({ games }) => {
  
  if (!games || games.length === 0) {
    return (
      <div className="game-grid">
        <p className="empty-list-message">
          No se encontraron juegos. ¡Añade uno nuevo!
        </p>
      </div>
    );
  }

  return (
    <div className="game-grid">
      {/* 👇 2. Dejar de pasar 'userId' */}
      {games.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
};

export default GameGrid;