import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCyNQ84sn6evkFTg6sUNtFRg2nHSieGUgs",
  authDomain: "eyecare-bca-project.firebaseapp.com",
  projectId: "eyecare-bca-project",
  storageBucket: "eyecare-bca-project.firebasestorage.app",
  messagingSenderId: "75072374432",
  appId: "1:75072374432:web:1042283311d4b1a756ebc5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase initialized");

export { auth, db };