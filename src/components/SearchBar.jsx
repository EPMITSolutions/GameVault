import React from 'react';
import styled from 'styled-components';

const SearchContainer = styled.div`
  flex-grow: 1; // Para que ocupe el espacio
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  background-color: #2a2a3e;
  border: 1px solid #3a3a50;
  border-radius: 8px;
  color: #ffffff;

  &::placeholder {
    color: #a9a9d1;
  }
`;

const SearchBar = ({ value, onChange }) => {
  return (
    <SearchContainer>
      <SearchInput 
        type="text"
        placeholder="Busca un juego por añadir (Ej: 'Elden Ring')"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </SearchContainer>
  );
};

export default SearchBar;