
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBM4zC9GmwHDUMoQ6wL01omdZ1gLcdGq10",
  authDomain: "mini-reactjs-shop.firebaseapp.com",
  projectId: "mini-reactjs-shop",
  storageBucket: "mini-reactjs-shop.firebasestorage.app",
  messagingSenderId: "358145248447",
  appId: "1:358145248447:web:29c43881665da876178a0a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)