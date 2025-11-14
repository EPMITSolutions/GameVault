import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebase.js'; // <-- Ruta corregida (asumiendo que está en /src)
import { createUserWithEmailAndPassword } from 'firebase/auth'; // <-- Función correcta

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      // Usa la función de Firebase correcta
      await createUserWithEmailAndPassword(auth, email, password);
      // El 'AuthProvider' se dará cuenta y te redirigirá,
      // pero forzamos por si acaso.
      navigate('/dashboard'); 
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Este email ya está en uso.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña debe tener al menos 6 caracteres.');
      } else {
        setError('Error al registrar. (' + err.code + ')');
      }
    }
  };

  // Tu CSS global ('body') ya le da el fondo oscuro
  // Podemos usar clases genéricas que puedes estilizar luego
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Crear Cuenta en GameVault</h2>
        <form onSubmit={handleRegister} className="auth-form">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="auth-input" // Usa clases de tu CSS si las tienes
          />
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth-input"
          />
          <button type="submit" className="add-game-btn">Registrarse</button>
        </form>
        {error && <p className="auth-error">{error}</p>}
        <p className="auth-link">
          ¿Ya tienes cuenta? <Link to="/login">Inicia Sesión</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;