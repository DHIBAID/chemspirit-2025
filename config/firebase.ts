// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCQfIdViD4uu_BwibH54RwA6vI4T9GD-qM",
  authDomain: "chemspirit2025.firebaseapp.com",
  projectId: "chemspirit2025",
  storageBucket: "chemspirit2025.firebasestorage.app",
  messagingSenderId: "397551947169",
  appId: "1:397551947169:web:53deed39bb3d08d8168fe0",
  measurementId: "G-KM6D5RWRCY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
