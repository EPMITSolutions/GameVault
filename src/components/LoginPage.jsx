// src/components/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../src/firebase.js'; // Tu config de Firebase
import { signInWithEmailAndPassword } from 'firebase/auth';
// Asumo que ya no necesitas 'useAuth' aquí si GuestRoute te protege

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null); // Limpiar errores previos

    try {
      // 1. Intentar iniciar sesión con Firebase
      await signInWithEmailAndPassword(auth, email, password);
      
      // 2. ¡Éxito! Firebase Auth notificará al AuthContext.
      // GuestRoute se encargará de redirigir, pero podemos forzarlo.
      navigate('/dashboard'); // Redirigir al dashboard

    } catch (err) {
      // 3. Manejar error
      console.error(err);
      setError('Error al iniciar sesión. Verifica tus credenciales.');
    }
  };

  return (
    <div>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit">Entrar</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default LoginPage;