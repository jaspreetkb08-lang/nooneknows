
import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, inMemoryPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDbBH86Nb_vIhi77JcQDjI6CdYNMi9VD4",
  authDomain: "myproject-0804.firebaseapp.com",
  projectId: "myproject-0804",
  storageBucket: "myproject-0804.firebasestorage.app",
  messagingSenderId: "635000802014",
  appId: "1:635000802014:web:8dec13f134f1d49faf104f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Force login on refresh by setting persistence to NONE (inMemory)
// This ensures that when the page is refreshed, the auth state is lost, requiring a new login.
setPersistence(auth, inMemoryPersistence).catch((error) => {
    console.error("Error setting persistence:", error);
});
