// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEhLBZHo9w8aybaxswYFbUPUHmWBvQ9a4",
  authDomain: "lyricode-portfolio.firebaseapp.com",
  projectId: "lyricode-portfolio",
  storageBucket: "lyricode-portfolio.firebasestorage.app",
  messagingSenderId: "86225179794",
  appId: "1:86225179794:web:6d90567f69ccb48f26024b",
  measurementId: "G-0XE59HQN3K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);