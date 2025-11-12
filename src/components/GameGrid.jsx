import React from 'react';
import styled from 'styled-components';
import GameCard from './GameCard'; // Lo crearemos ahora

// --- Estilos ---
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;

const EmptyMessage = styled.p`
  color: #a9a9d1;
  text-align: center;
  font-size: 18px;
`;

// --- El Componente ---

const GameGrid = ({ games }) => {
  if (!games || games.length === 0) {
    return <EmptyMessage>No se encontraron juegos. ¡Añade uno nuevo!</EmptyMessage>;
  }

  return (
    <Grid>
      {games.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
    </Grid>
  );
};

export default GameGrid;