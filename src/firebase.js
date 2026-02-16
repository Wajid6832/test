import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD83W2drIDMULcuEuHMXlQXCf3VWP56zUM",
  authDomain: "e-commerce-application-67bd6.firebaseapp.com",
  projectId: "e-commerce-application-67bd6",
  storageBucket: "e-commerce-application-67bd6.firebasestorage.app",
  messagingSenderId: "881638362828",
  appId: "1:881638362828:web:bdb60f96edf272ce5f3c69"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
