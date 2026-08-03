// Firebase configuration

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const firebaseConfig = {

  apiKey: "AIzaSyCmUG9kWGAkmDe3sJQzTLrkBeqDwyfrTRo",

  authDomain: "talent-hub-rwanda.firebaseapp.com",

  projectId: "talent-hub-rwanda",

  storageBucket: "talent-hub-rwanda.firebasestorage.app",

  messagingSenderId: "343300890501",

  appId: "1:343300890501:web:8bfee7dff109e79517aeec"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);


// Initialize Authentication

const auth = getAuth(app);


export { auth };