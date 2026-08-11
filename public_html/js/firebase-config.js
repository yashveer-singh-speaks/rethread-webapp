import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCntc82vjpynm-zvMSfnomRCjbM-6566YY",
    authDomain: "rethread-webapp.firebaseapp.com",
    projectId: "rethread-webapp",
    storageBucket: "rethread-webapp.firebasestorage.app",
    messagingSenderId: "863011933414",
    appId: "1:863011933414:web:0feeb7b4e681676f3dbf27"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
