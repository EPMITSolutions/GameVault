// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
// ❗️ IMPORTA FIRESTORE
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCCdpS6CTZ0eioQVLVoYBjskStGXe9BJvI",
  authDomain: "gamevault-41876.firebaseapp.com",
  projectId: "gamevault-41876",
  storageBucket: "gamevault-41876.firebasestorage.app",
  messagingSenderId: "243250411883",
  appId: "1:243250411883:web:61037f5e19736f9e9db42e",
  measurementId: "G-ZQJVVMW0H8"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// --- Exportar Servicios ---
export const auth = getAuth(app);
export const db = getFirestore(app); // ❗️ EXPORTA LA BASE DE DATOS

// --- Métodos de Autenticación (Tus funciones actuales) ---
const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider);
};

export const registerWithEmail = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginWithEmail = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logout = () => {
  return signOut(auth);
};