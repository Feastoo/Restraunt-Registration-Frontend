import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAvymo5O10MYTnKm12Zn00t3SIl6JL9JVU",
  authDomain: "feastoo-auth.firebaseapp.com",
  projectId: "feastoo-auth",
  storageBucket: "feastoo-auth.firebasestorage.app",
  messagingSenderId: "652222907774",
  appId: "1:652222907774:web:3c6cc8e216f77b57265f2f",
  measurementId: "G-MX5VFQMFBP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

