import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsQbw3da-1l9qr5_X5_NPA_PDWnNyEkFI", // ← replace with your actual key
  authDomain: "cj-limited-website.firebaseapp.com",
  projectId: "cj-limited-website",
  storageBucket: "cj-limited-website.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:000000000000"
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);
const auth = getAuth(app);
const googleProv = new GoogleAuthProvider();
googleProv.setCustomParameters({ prompt: 'select_account' });

// Expose variables for legacy inline event handlers like onsubmit="submitQuote()"
window._db = db;
window._addDoc = addDoc;
window._collection = collection;
window._serverTimestamp = serverTimestamp;

// Expose Auth variables
window._auth = auth;
window._googleProv = googleProv;
window._signInWithPopup = signInWithPopup;
window._onAuthStateChanged = onAuthStateChanged;
window._signOut = signOut;
window._createUserWithEmailAndPassword = createUserWithEmailAndPassword;
window._signInWithEmailAndPassword = signInWithEmailAndPassword;

export { db, collection, addDoc, serverTimestamp, auth, googleProv, signInWithPopup, onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword };
