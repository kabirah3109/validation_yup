// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth"; // 👈 Add GithubAuthProvider

const firebaseConfig = {
 apiKey: "AIzaSyBuVGqNpE3_EmX8agzHm3Kd-_s4uG-SMVc",
  authDomain: "myreactauth-b2189.firebaseapp.com",
  projectId: "myreactauth-b2189",
  storageBucket: "myreactauth-b2189.firebasestorage.app",
  messagingSenderId: "82510020069",
  appId: "1:82510020069:web:609e6ff1c12231a788830c"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider(); // 👈 Initialize it

export { auth, googleProvider, githubProvider }; // 👈 Export it





