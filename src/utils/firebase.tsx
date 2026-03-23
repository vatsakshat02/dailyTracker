// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-yczEyRIzIR29U_MnVqgPS5yUsi-DOgM",
  authDomain: "dailytracker-7d33f.firebaseapp.com",
  projectId: "dailytracker-7d33f",
  storageBucket: "dailytracker-7d33f.firebasestorage.app",
  messagingSenderId: "536522206319",
  appId: "1:536522206319:web:88662527d295059c55719a",
  measurementId: "G-N8474HES8D",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
