// En src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage"; // Descomenta esto si vas a subir imágenes

// --- IMPORTANTE ---
// Pega aquí la configuración de tu proyecto de Firebase
// La encuentras en tu Consola de Firebase -> Configuración del proyecto
const firebaseConfig = {
  apiKey: "AIzaSyCCdpS6CTZ0eioQVLVoYBjskStGXe9BJvI",
  authDomain: "gamevault-41876.firebaseapp.com",
  projectId: "gamevault-41876",
  storageBucket: "gamevault-41876.firebasestorage.app",
  messagingSenderId: "243250411883",
  appId: "1:243250411883:web:61037f5e19736f9e9db42e",
  measurementId: "G-ZQJVVMW0H8"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar los servicios que necesitas
// 'db' es la base de datos de Firestore
// 'auth' es el servicio de Autenticación
export const db = getFirestore(app);
export const auth = getAuth(app);
// export const storage = getStorage(app); // Descomenta esto si lo necesitas

export default app;