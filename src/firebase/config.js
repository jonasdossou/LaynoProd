import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// REMPLACEZ avec VOS clés de configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBkmCqgJERPM0DwM21LNvYPlpmcsMbiSrU",
  authDomain: "laynoprod-a1848.firebaseapp.com",
  projectId: "laynoprod-a1848",
  storageBucket: "laynoprod-a1848.firebasestorage.app",
  messagingSenderId: "644780800495",
  appId: "1:644780800495:web:160b62ab8c6a8d50f25e1a"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Initialiser Firestore
export const db = getFirestore(app);