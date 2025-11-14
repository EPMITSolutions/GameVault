// En: src/components/GameCard.jsx

import React, { useState } from 'react';
import { db } from '../firebase.js';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
// 👇 1. IMPORTAMOS useAuth (la "otra manera")
import { useAuth } from '../context/AuthContext'; 

// --- Funciones auxiliares ---
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
const STATUS_OPTIONS = ['completado', 'jugando', 'pendiente', 'abandonado'];
// Tu lista de plataformas (ya no tiene el 'PC' duplicado)
const PLATFORM_OPTIONS = ['SteamDeck','PC', 'PlayStation 5', 'PlayStation 4', 'PlayStation 3', 'PlayStation 2', 'PlayStation 1', 'Nintendo Switch', '3DS', 'DS', 'GameBoy Advance', 'GameBoy Color'];

// --- Componente ---

// 👇 2. ELIMINAMOS 'userId' de los props
const GameCard = ({ game }) => {
  
  // 👇 3. LLAMAMOS a useAuth para obtener el usuario DIRECTAMENTE
  const { currentUser } = useAuth();
  
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Hacemos el estado de edición "seguro" por si faltan datos
 const [editedGame, setEditedGame] = useState({
  name: game.name || 'Sin Título',
  platforms: Array.isArray(game.platforms) ? game.platforms.join(', ') : (game.platforms || 'Sin Plataforma'),
  status: game.status || 'pendiente',
  userRating: game.userRating || 0,
  ...game,
});


  // 👇 4. Extraemos los datos de forma SEGURA
  // (Esto arregla el error 'toLowerCase' que impedía que se vieran las imágenes)
  const id = game.id;
  const title = game.name || 'Sin Título';
  const imageUrl = game.background_image;
  const status = game.status || ''; // <-- Arreglo clave
  const platform = game.platforms || 'Sin Plataforma';
  const rating = game.userRating || game.rating || 0;

  const getRatingColorClass = (score) => {
    if (score >= 9) return 'rating-color-green';
    if (score >= 7) return 'rating-color-blue';
    if (score >= 6) return 'rating-color-yellow';
    if (score >= 5) return 'rating-color-orange';
    return 'rating-color-red';
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedGame(prev => ({ ...prev, [name]: value }));
  };

  // 👇 5. ARREGLO en handleSave y handleDelete
  const handleSave = async () => {
  const userId = currentUser?.uid; 
  if (!userId) {
    alert("Error: No se ha detectado el usuario.");
    return;
  }

  console.log("🧩 handleSave iniciado");
  console.log("➡️ userId:", userId);
  console.log("➡️ id:", id);
  console.log("➡️ editedGame:", editedGame);

  try {
    const gameRef = doc(db, 'usuarios', userId, 'juegos', String(id));

    const dataToSave = {
      name: String(editedGame.name || ''),
      platforms: Array.isArray(editedGame.platforms)
        ? editedGame.platforms.join(', ')
        : String(editedGame.platforms || ''),
      status: String(editedGame.status || 'pendiente'),
      userRating: Number(editedGame.userRating) || 0,
    };

    console.log("🧠 Guardando datos validados:", dataToSave);

    await updateDoc(gameRef, dataToSave);
    setIsFlipped(false);
  } catch (error) {
    console.error("❌ Error al guardar el juego:", error);
    alert("Error al guardar los cambios. Revisa la consola.");
  }
};

  const handleDelete = async () => {
    const userId = currentUser?.uid; // Usamos el usuario del Contexto

    if (!userId) {
      alert("Error: No se ha detectado el usuario.");
      return;
    }
    if (window.confirm("¿Estás seguro de que quieres eliminar este juego?")) {
      try {
        const gameRef = doc(db, 'usuarios', userId, 'juegos', id);
        await deleteDoc(gameRef);
      } catch (error) {
        console.error("Error al eliminar el juego: ", error);
        alert("Error al eliminar el juego.");
      }
    }
  };

  // --- RENDERIZADO (COMPLETO Y ARREGLADO) ---
  return (
    <div className={`game-card ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="game-card-inner">
        
        {/* --- CARA FRONTAL --- */}
        <div className="game-card-front">
          <div className="card-image-wrapper">
            <img src={imageUrl || 'https://via.placeholder.com/300x160'} alt={title} className="card-image" />
            
            {status && (
              <span className={`game-status-badge status-${status.toLowerCase()}`}>
                {capitalize(status)}
              </span>
            )}

            <div className={`game-rating-circle ${getRatingColorClass(rating)}`}>
              {Number(rating).toFixed(1)}
            </div>
          </div>
          <div className="game-info-front">
            <h3>{title}</h3>
            <p className="game-platform">{platform}</p>
          </div>
        </div>

        {/* --- CARA TRASERA (EDICIÓN) --- */}
        <div className="game-card-back">
          <h4>Editar Juego</h4>
          <label>
            Título:
            <input 
              type="text" 
              name="name"
              value={editedGame.name} 
              onChange={handleChange} 
              className="edit-field"
              onClick={e => e.stopPropagation()}
            />
          </label>
          <label>
            Plataforma:
            <select 
              name="platforms"
              value={editedGame.platforms} 
              onChange={handleChange} 
              className="edit-select"
              onClick={e => e.stopPropagation()}
            >
              {PLATFORM_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <label>
            Estado:
            <select 
              name="status"
              value={editedGame.status} 
              onChange={handleChange} 
              className="edit-select"
              onClick={e => e.stopPropagation()}
            >
              {/* 👇 6. ARREGLO DEL TYPO (era </miste>) */}
              {STATUS_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{capitalize(opt)}</option>
              ))}
            </select>
          </label>
          <label>
            Nota:
            <input 
              type="number" 
              name="userRating"
              value={editedGame.userRating || ''} 
              onChange={handleChange} 
              min="0" 
              max="10" 
              step="0.1" 
              className="edit-field"
              onClick={e => e.stopPropagation()}
            />
          </label>
          <div className="action-buttons">
            <button 
              onClick={e => { e.stopPropagation(); handleSave(); }} 
              className="save-btn"
            >
              Guardar
            </button>
            
            <button 
              onClick={e => { e.stopPropagation(); handleDelete(); }} 
              className="delete-btn"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;