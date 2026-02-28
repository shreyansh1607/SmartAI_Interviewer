
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "smartai-1607.firebaseapp.com",
  projectId: "smartai-1607",
  storageBucket: "smartai-1607.firebasestorage.app",
  messagingSenderId: "68981564253",
  appId: "1:68981564253:web:1a996ab8f9c3a45b69beb4",
  measurementId: "G-M4TL9DF39C"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}