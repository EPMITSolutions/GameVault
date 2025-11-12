import React from 'react';
import styled from 'styled-components';

// --- Estilos ---

const Card = styled.div`
  background-color: #2a2a3e;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #3a3a50;
  display: flex;
  flex-direction: column;
`;

const CardImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover; // Asegura que la imagen cubra el espacio
`;

const CardContent = styled.div`
  padding: 16px;
`;

const CardTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 4px 0;
`;

const CardSub = styled.p`
  font-size: 14px;
  color: #a9a9d1;
  margin: 0 0 12px 0;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #ffffff;
  margin-bottom: 16px;

  span {
    color: #a9a9d1;
    font-weight: 500;
  }
`;

const CardFooter = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px;
  border-top: 1px solid #3a3a50;
`;

const IconButton = styled.button`
  background-color: #3a3a50;
  color: #a9a9d1;
  border: none;
  border-radius: 6px;
  padding: 8px;
  cursor: pointer;
  flex: 1; // Para que ocupen todo el espacio
  font-weight: 600;

  &:hover {
    background-color: #6c5ce7;
    color: #ffffff;
  }
`;

// --- El Componente ---

const GameCard = ({ game }) => {
  return (
    <Card>
      {/* Asumo que guardarás la URL de la imagen en 'coverImage' */}
      <CardImage src={game.coverImage || 'https://via.placeholder.com/300x160'} alt={game.title} />
      
      <CardContent>
        <CardTitle>{game.title}</CardTitle>
        <CardSub>{game.genre}</CardSub> {/* Asumo que tienes 'genre' */}
        
        <InfoRow>
          <span>⭐ {game.rating || 'N/A'}</span>
          <span>🎮 {game.platform}</span> {/* Asumo que tienes 'platform' */}
          <span>🕒 {game.hours || 0} h</span>
        </InfoRow>
      </CardContent>

      <CardFooter>
        <IconButton>Editar</IconButton>
        <IconButton>Ver</IconButton>
        <IconButton>Borrar</IconButton>
      </CardFooter>
    </Card>
  );
};

export default GameCard;