// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAfa4V5kb1OhEBoBV_c8-w0uogcHFzz37c",
  authDomain: "medx-f2e5b.firebaseapp.com",
  projectId: "medx-f2e5b",
  storageBucket: "medx-f2e5b.firebasestorage.app",
  messagingSenderId: "440577686622",
  appId: "1:440577686622:web:74435dfa2824175cea48cf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Configure Google Auth Provider
googleProvider.addScope('email');
googleProvider.addScope('profile');

export default app;