import React from 'react';
import styled, { css } from 'styled-components';

// --- Estilos ---

const TabsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const TabButton = styled.button`
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background-color: #2a2a3e;
  color: #a9a9d1;
  transition: all 0.2s ease;

  /* Estilo condicional para el botón ACTIVO */
  ${props =>
    props.active &&
    css`
      background-color: #6c5ce7; // Color principal (ej. morado)
      color: #ffffff;
    `}
`;

// --- El Componente ---

const FILTROS = ['Todos', 'Jugando', 'Completados', 'Pendientes', 'Abandonados'];

const FilterTabs = ({ currentFilter, onChangeFilter }) => {
  return (
    <TabsContainer>
      {FILTROS.map(filter => (
        <TabButton
          key={filter}
          active={currentFilter === filter}
          onClick={() => onChangeFilter(filter)}
        >
          {filter} 
          {/* Opcional: podrías pasar el conteo de juegos en cada categoría */}
        </TabButton>
      ))}
    </TabsContainer>
  );
};

export default FilterTabs;