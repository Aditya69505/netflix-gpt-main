// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyB33YtUs5jCPiszxXkZljUJ2D7Muy_eNX8",
  authDomain: "netflixdemo-86269.firebaseapp.com",
  projectId: "netflixdemo-86269",
  storageBucket: "netflixdemo-86269.firebasestorage.app",
  messagingSenderId: "404532305963",
  appId: "1:404532305963:web:fa3f1a21579b690731ca6e",
  measurementId: "G-W8VRPJXEE5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
