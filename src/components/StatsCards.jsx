import React from 'react';
import styled from 'styled-components';

// --- Estilos con Styled Components ---
// (Puedes ajustar los colores para que coincidan exactamente con tu diseño)

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
`;

const StatCard = styled.div`
  background-color: #2a2a3e; // Color de fondo de la tarjeta
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #3a3a50;
  
  h3 {
    font-size: 14px;
    color: #a9a9d1; // Color del título (ej. "Total de juegos")
    margin: 0 0 10px 0;
    font-weight: 500;
  }
  
  p {
    font-size: 32px;
    color: #ffffff; // Color del número grande
    margin: 0;
    font-weight: 700;
  }
`;

// --- El Componente ---

const StatsCards = ({ totalGames, completedGames, hoursPlayed, avgRating }) => {
  return (
    <StatsContainer>
      <StatCard>
        <h3>Total de juegos</h3>
        <p>{totalGames}</p>
      </StatCard>
      
      <StatCard>
        <h3>Completados</h3>
        <p>{completedGames}</p>
      </StatCard>
      
      <StatCard>
        <h3>Horas Totales</h3>
        <p>{hoursPlayed}h</p>
      </StatCard>
      
      <StatCard>
        <h3>Promedio</h3>
        <p>{avgRating}</p>
      </StatCard>
    </StatsContainer>
  );
};

export default StatsCards;