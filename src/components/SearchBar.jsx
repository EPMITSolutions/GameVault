// En: src/components/SearchBar.jsx
import React from 'react';

const SearchBar = ({ value, onChange }) => {
  return (
    // 👇 Tu CSS espera .search-bar dentro de .search-section
    <div className="search-bar"> 
      
      {/* <div className="search-icon">🔍</div>  (Opcional, si tu CSS lo usa) */}
      
      <input 
        type="text"
        className="search-input" // Tu CSS le dará estilo
        placeholder="Busca un juego por añadir (Ej: 'Elden Ring')"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      
      {/* Tu CSS tiene un botón 'Buscar' morado/rosa */}
      <button className="search-button">Buscar</button>
    </div>
  );
};

export default SearchBar;