// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtpPasPsBYQid76Ky58sjFxE91jLJgEC8",
  authDomain: "travel-c332c.firebaseapp.com",
  projectId: "travel-c332c",
  storageBucket: "travel-c332c.appspot.com",
  messagingSenderId: "234330197946",
  appId: "1:234330197946:web:b3244dae4a223ed7485783",
  measurementId: "G-QX8XDEB4V4"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
