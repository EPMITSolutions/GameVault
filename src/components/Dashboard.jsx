import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Importa ❗️db❗️ y tus funciones de auth
import { logout, auth, db } from '../firebase'; 
import { onAuthStateChanged } from 'firebase/auth';
import { collection, doc, onSnapshot, setDoc, deleteDoc, query } from 'firebase/firestore';

// Importa los iconos que usaremos de tu archivo Icons.jsx
import { 
  DashboardIcon, 
  SearchIcon, 
  ListIcon, 
  TrophyIcon, 
  ClockIcon, 
  StarIcon,
  XIcon,
  GamepadIcon // Icono para "Jugando"
} from './Icons'; // Asegúrate que la ruta a Icons.jsx sea correcta

// Importa el CSS del tema MORADO
import './Dashboard.css';

// ❗️❗️ REEMPLAZA ESTO CON TU API KEY DE RAWG.IO ❗️❗️
const YOUR_API_KEY = '4826dedc75e746ada68d8e80923ffc77'; 
const API_URL = 'https://api.rawg.io/api/games';

// MAPEO DE NOMBRES A URLs DE LOGOS (¡USA TUS NOMBRES DE ARCHIVO!)
// Asegúrate de tener estas imágenes en la carpeta public/logos/
const platformLogos = {
  "PlayStation 1": "../../public/logos/ps1.png",
  "PlayStation 2": "../../public/logos/ps2.png",
  "PlayStation 3": "./logos/ps_logo.png", // Usa un logo genérico si no tienes PS3
  "PlayStation 4": "./logos/ps4.png",
  "PlayStation 5": "./logos/ps5.png",
  "Steam Deck": "./logos/steamdeck.jpg",
  "Switch": "./logos/switch.png",
  "Game Boy Advance": "./logos/gba.jpg",
  "DS": "./logos/ds.png", // Asegúrate de tener este logo
  "Game Boy": "./logos/gb.png", // Asegúrate de tener este logo
  "PC": "./logos/pc.png",     // Asegúrate de tener este logo
  "default": "./logos/default.png" // Un logo genérico por si acaso
};

// Lista de plataformas para el selector
const platformOptions = [
  "PC", "Steam Deck", "Switch",
  "PlayStation 5", "PlayStation 4", "PlayStation 3", "PlayStation 2", "PlayStation 1",
  "DS", "Game Boy Advance", "Game Boy"
];


const Dashboard = () => {
  const navigate = useNavigate();

  // --- Estados de la Aplicación ---
  const [user, setUser] = useState(null); 
  const [miLista, setMiLista] = useState([]); 
  const [loadingList, setLoadingList] = useState(true); 
  
  // --- Estados de Búsqueda ---
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // Estado para los filtros de la UI
  const [filterStatus, setFilterStatus] = useState('todos'); // 'todos', 'jugando', 'completado', 'pendiente', 'abandonado'

  // Efecto 1: Obtener el usuario actual
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login'); // Si no hay usuario, fuera
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Efecto 2: Cargar la lista de juegos del usuario desde Firestore
  useEffect(() => {
    if (user) { 
      setLoadingList(true);
      const q = query(collection(db, 'usuarios', user.uid, 'juegos'));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const gamesList = snapshot.docs.map(doc => ({
          id: doc.id, 
          ...doc.data()
        }));
        setMiLista(gamesList);
        setLoadingList(false);
      }, (error) => {
        console.error("Error al cargar la lista de juegos:", error);
        setLoadingList(false);
      });
      return () => unsubscribe();
    }
  }, [user]); 

  // --- Función de Logout ---
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  // --- Función de Búsqueda (API de RAWG) ---
  const handleSearch = async () => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      return;
    }
    setLoadingSearch(true);
    try {
      const response = await fetch(`${API_URL}?key=${YOUR_API_KEY}&search=${encodeURIComponent(searchTerm)}&page_size=5`);
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Error al buscar en la API:", error);
    }
    setLoadingSearch(false);
  };

  // --- Función para AÑADIR juego a Firestore ---
  const handleAddGame = async (game) => {
    if (!user) return; 
    
    const gameRef = doc(db, 'usuarios', user.uid, 'juegos', String(game.id));
    
    // Obtenemos la primera plataforma compatible de la API como valor por defecto
    const defaultPlatform = game.platforms?.map(p => p.platform.name).find(name => platformOptions.includes(name)) || 'PC';

    const newGame = {
      id: game.id,
      name: game.name,
      background_image: game.background_image,
      genres: game.genres?.map(g => g.name).slice(0, 2).join(' / ') || 'Sin género',
      rating: game.rating || 0, // Rating de la API
      status: 'pendiente', // Estado inicial
      playtime: 0, // Horas jugadas por el usuario
      userRating: 0,  // Nota del usuario
      userPlatform: defaultPlatform // Plataforma del usuario
    };

    try {
      await setDoc(gameRef, newGame);
      setSearchTerm('');
      setSearchResults([]);
    } catch (error) {
      console.error("Error al añadir juego:", error);
    }
  };
  
  // --- Función para ELIMINAR juego de Firestore ---
  const handleRemoveGame = async (gameId) => {
    if (!user) return;
    if (window.confirm("¿Seguro que quieres eliminar este juego?")) {
      const gameRef = doc(db, 'usuarios', user.uid, 'juegos', String(gameId));
      try {
        await deleteDoc(gameRef);
      } catch (error) {
        console.error("Error al eliminar juego:", error);
      }
    }
  };

  // --- Función para CAMBIAR ESTADO del juego en Firestore ---
  const handleStatusChange = async (gameId, newStatus) => {
    if (!user) return;
    const gameRef = doc(db, 'usuarios', user.uid, 'juegos', String(gameId));
    try {
      await setDoc(gameRef, { status: newStatus }, { merge: true });
    } catch (error) {
      console.error("Error al actualizar estado:", error);
    }
  };

  // --- Función para actualizar campos (horas, nota, plataforma) ---
  const handleFieldUpdate = async (gameId, field, value) => {
    if (!user) return;
    const gameRef = doc(db, 'usuarios', user.uid, 'juegos', String(gameId));
    
    let finalValue = value;
    // Si el campo es numérico, lo convertimos a Número
    if (field === 'playtime' || field === 'userRating') {
      finalValue = Number(value) || 0;
    }
    // Si es texto (como userPlatform), se guarda como texto

    try {
      await setDoc(gameRef, { [field]: finalValue }, { merge: true });
    } catch (error) {
      console.error("Error al actualizar campo:", error);
    }
  };


  // --- Lógica de Renderizado (Cálculos dinámicos) ---
  const totalGames = miLista.length;
  const completedGames = miLista.filter(g => g.status === 'completado').length;
  const playingGames = miLista.filter(g => g.status === 'jugando').length;
  const pendingGames = miLista.filter(g => g.status === 'pendiente').length;
  const abandonedGames = miLista.filter(g => g.status === 'abandonado').length;
  
  // Usamos las horas del usuario (playtime)
  const totalHours = miLista.reduce((sum, game) => sum + (game.playtime || 0), 0);
  
  // Usamos la nota del usuario (userRating)
  const ratedGames = miLista.filter(g => (g.userRating || 0) > 0);
  const averageRating = ratedGames.length > 0 
    ? (ratedGames.reduce((sum, game) => sum + (game.userRating || 0), 0) / ratedGames.length).toFixed(1)
    : '0.0';

  // Filtra la lista de juegos a mostrar
  const filteredList = miLista.filter(game => {
    if (filterStatus === 'todos') return true;
    return game.status === filterStatus;
  });

  // --- JSX (Layout del tema Morado) ---
  return (
    <div className="collection-dashboard">
      {/* ===== BARRA LATERAL ===== */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>GameVault</h3>
        </div>

        <nav className="sidebar-nav">
          <p>NAVEGACIÓN</p>
          <a href="#" className="nav-item active">
            <DashboardIcon />
            Dashboard
          </a>
          <a href="#" className="nav-item">
            <SearchIcon />
            Buscar Juegos
          </a>
          <a href="#" className="nav-item">
            <ListIcon />
            Mi Lista
          </a>
        </nav>

        {user && (
          <div className="sidebar-footer">
            <div className="user-profile">
              <div className="user-avatar">
                {user.email ? user.email[0].toUpperCase() : 'U'}
              </div>
              <div className="user-info">
                <p>{user.displayName || user.email}</p>
                <span>Miembro</span>
              </div>
            </div>
            <a href="#" className="logout-link" onClick={handleLogout}>
              [+] Cerrar Sesión
            </a>
          </div>
        )}
      </aside>

      {/* ===== CONTENIDO PRINCIPAL ===== */}
      <main className="main-content">
        <header className="main-header">
          <div>
            <h2>Mi Colección</h2>
            <p>Gestiona tus videojuegos favoritos</p>
          </div>
          <button className="add-game-btn">+ Agregar Juego</button>
        </header>

        {/* --- Barra de Estadísticas (Dinámica) --- */}
        <section className="stats-bar">
          <div className="stat-card">
            <div className="stat-icon icon-total">
              <DashboardIcon />
            </div>
            <div className="stat-info">
              <p>Total de juegos</p>
              <span>{totalGames}</span> {/* ✨ DINÁMICO */}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-completed">
              <TrophyIcon />
            </div>
            <div className="stat-info">
              <p>Completados</p>
              <span>{completedGames}</span> {/* ✨ DINÁMICO */}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-hours">
              <ClockIcon />
            </div>
            <div className="stat-info">
              <p>Horas Totales</p>
              <span>{totalHours}h</span> {/* ✨ DINÁMICO */}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-rating">
              <StarIcon />
            </div>
            <div className="stat-info">
              <p>Promedio</p>
              <span>{averageRating}</span> {/* ✨ DINÁMICO */}
            </div>
          </div>
        </section>

        {/* --- SECCIÓN: Búsqueda --- */}
        <section className="search-section">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Busca un juego para añadir (Ej: 'Elden Ring')"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()} 
            />
            <button onClick={handleSearch} disabled={loadingSearch}>
              {loadingSearch ? 'Buscando...' : 'Buscar'}
            </button>
          </div>

          {searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map(game => (
                <div key={game.id} className="result-item">
                  <img src={game.background_image} alt={game.name} />
                  <span>{game.name}</span>
                  <button onClick={() => handleAddGame(game)} className="add-btn">+</button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* --- Filtros (Dinámicos) --- */}
        <section className="filter-tabs">
          <button 
            className={`tab-item ${filterStatus === 'todos' ? 'active' : ''}`}
            onClick={() => setFilterStatus('todos')}
          >
            Todos ({totalGames}) {/* ✨ DINÁMICO */}
          </button>
          <button 
            className={`tab-item ${filterStatus === 'jugando' ? 'active' : ''}`}
            onClick={() => setFilterStatus('jugando')}
          >
            Jugando ({playingGames}) {/* ✨ DINÁMICO */}
          </button>
          <button 
            className={`tab-item ${filterStatus === 'completado' ? 'active' : ''}`}
            onClick={() => setFilterStatus('completado')}
          >
            Completados ({completedGames}) {/* ✨ DINÁMICO */}
          </button>
          <button 
            className={`tab-item ${filterStatus === 'pendiente' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pendiente')}
          >
            Pendientes ({pendingGames}) {/* ✨ DINÁMICO */}
          </button>
          <button 
            className={`tab-item ${filterStatus === 'abandonado' ? 'active' : ''}`}
            onClick={() => setFilterStatus('abandonado')}
          >
            Abandonados ({abandonedGames}) {/* ✨ DINÁMICO */}
          </button>
        </section>

        {/* --- Cuadrícula de Juegos (Con todas las funciones) --- */}
        <section className="game-grid">
          
          {loadingList && <p className="empty-list-message">Cargando tu colección...</p>}

          {!loadingList && filteredList.length === 0 && (
            <p className="empty-list-message">
              No tienes juegos en esta categoría.
              {filterStatus === 'todos' && ' ¡Añade tu primer juego usando la barra de búsqueda!'}
            </p>
          )}

          {!loadingList && filteredList.map(game => (
            <div className="game-card" key={game.id}>
              <div className="card-image-container">
                <img src={game.background_image} alt={game.name} />
                
                <span className={`game-status-badge status-${game.status || 'pendiente'}`}>
                  {/* Muestra 'Pendiente' si el estado no está definido */}
                  {game.status ? game.status.charAt(0).toUpperCase() + game.status.slice(1) : 'Pendiente'}
                </span>
                
                <button 
                  className="remove-game-btn" 
                  onClick={() => handleRemoveGame(game.id)}
                >
                  <XIcon style={{ width: 18, height: 18 }} />
                </button>
              </div>
              
              <div className="card-content">
                <h3>{game.name}</h3>
                <p className="game-genre">
                  {game.genres || 'Sin género'}
                </p>

                {/* --- Campo de Nota Editable --- */}
                <div className="game-rating-editable">
                  <span>⭐</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    defaultValue={game.userRating || 0} // Usa defaultValue
                    onBlur={(e) => handleFieldUpdate(game.id, 'userRating', e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && e.target.blur()}
                    className="editable-field"
                  />
                </div>

                {/* --- Campo de Plataforma y Horas --- */}
                <div className="game-meta">
                  {/* Selector de plataforma con LOGO */}
                  <div className="platform-selector">
                    <img
                      src={platformLogos[game.userPlatform] || platformLogos["default"]}
                      alt={game.userPlatform}
                      className="platform-logo" 
                    />
                    <select
                      value={game.userPlatform || 'PC'} // Usa value para controlar el select
                      onChange={(e) => handleFieldUpdate(game.id, 'userPlatform', e.target.value)}
                      className="editable-field platform-select"
                    >
                      {platformOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      {/* Añade la opción actual si no está en la lista estándar */}
                      {!platformOptions.includes(game.userPlatform) && game.userPlatform && (
                        <option key={game.userPlatform} value={game.userPlatform}>
                          {game.userPlatform}
                        </option>
                      )}
                    </select>
                  </div>
                  
                  {/* Horas editables */}
                  <div className="game-hours-editable">
                    <input
                      type="number"
                      min="0"
                      defaultValue={game.playtime || 0} // Usa defaultValue
                      onBlur={(e) => handleFieldUpdate(game.id, 'playtime', e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && e.target.blur()}
                      className="editable-field"
                    />
                    <span>h</span>
                  </div>
                </div>

                {/* --- Iconos de Estado --- */}
                <div className="card-status-icons">
                  <button 
                    className={`icon-btn ${game.status === 'completado' ? 'active' : ''}`}
                    title="Completado"
                    onClick={() => handleStatusChange(game.id, 'completado')}>
                    <TrophyIcon />
                  </button>
                  <button 
                    className={`icon-btn ${game.status === 'jugando' ? 'active' : ''}`}
                    title="Jugando"
                    onClick={() => handleStatusChange(game.id, 'jugando')}>
                    <GamepadIcon />
                  </button>
                  <button 
                    className={`icon-btn ${game.status === 'pendiente' || !game.status ? 'active' : ''}`} // Pendiente es el default
                    title="Pendiente"
                    onClick={() => handleStatusChange(game.id, 'pendiente')}>
                    <ListIcon />
                  </button>
                  <button 
                    className={`icon-btn ${game.status === 'abandonado' ? 'active' : ''}`}
                    title="Abandonado"
                    onClick={() => handleStatusChange(game.id, 'abandonado')}>
                    <XIcon /> 
                  </button>
                </div>

              </div>
            </div>
          ))}

        </section>
      </main>
    </div>
  );
};

export default Dashboard;