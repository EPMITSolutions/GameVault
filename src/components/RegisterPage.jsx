// En tu archivo RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Importa 'auth' (el servicio) desde tu config
import { auth } from '../../src/firebase.js'; 
// 2. Importa la FUNCIÓN de Firebase para crear usuarios
import { createUserWithEmailAndPassword } from 'firebase/auth';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null); // Limpiar errores previos

    try {
      // 3. Llama a la función de Firebase
      // Pasa el servicio 'auth' primero, luego email y contraseña
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // ¡Éxito! 
      // El AuthContext se actualizará solo y GuestRoute te redirigirá.
      // Pero podemos forzar la navegación por si acaso.
      navigate('/dashboard'); 

    } catch (err) {
      // 4. Manejar errores comunes de registro
      console.error(err.code);
      if (err.code === 'auth/email-already-in-use') {
        setError('Este email ya está registrado.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña es muy débil. Debe tener al menos 6 caracteres.');
      } else {
        setError('Error al crear la cuenta. Inténtalo de nuevo.');
      }
    }
  };

  return (
    <div>
      <h2>Crear Cuenta</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Contraseña (mín. 6 caracteres)" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit">Registrarse</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default RegisterPage;