// Configuração do Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDaUiE8LjYDQARujR9yaqvqms07vzC1oEo",
  authDomain: "desenvolvimento-web---pucpr.firebaseapp.com",
  projectId: "desenvolvimento-web---pucpr",
  storageBucket: "desenvolvimento-web---pucpr.firebasestorage.app",
  messagingSenderId: "246594410791",
  appId: "1:246594410791:web:35c345d550864dceb67102"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
