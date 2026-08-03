import { auth } from "./firebase.js";

import { 
    createUserWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";




//    PASSWORD SHOW / HIDE


const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");


if(togglePassword && passwordInput){

    togglePassword.addEventListener("click",()=>{

        if(passwordInput.type === "password"){

            passwordInput.type = "text";
            togglePassword.textContent = "🙈";

        }else{

            passwordInput.type = "password";
            togglePassword.textContent = "👁";

        }

    });

}




//    REGISTER FIREBASE



const registerForm = document.getElementById("register-form");


if(registerForm){

    registerForm.addEventListener("submit", async(e)=>{

        e.preventDefault();


        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        const confirmPassword = document.getElementById("confirmPassword").value;



        if(password !== confirmPassword){

            alert("Passwords do not match!");

            return;

        }


        try{

            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );


           

            window.location.href="login.html";


        }catch(error){

            alert(error.message);

        }


    });

}
/* ==========================
   LOGIN FIREBASE
========================== */

import { 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const loginForm = document.getElementById("login-form");


if(loginForm){

    loginForm.addEventListener("submit", async(e)=>{

        e.preventDefault();


        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;


        try{

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );


            
            window.location.href = "index.html";


        }catch(error){

            alert("Invalid email or password");

        }

    });

}
/* ==========================
   LOGOUT FIREBASE
========================== */

import { signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const logoutBtn = document.getElementById("logout-btn");
    console.log(logoutBtn);


if(logoutBtn){

    logoutBtn.addEventListener("click", async(e)=>{

        e.preventDefault();

        try{

            await signOut(auth);

            
            window.location.href = "login.html";


        }catch(error){

            alert(error.message);

        }

    });

}
console.log("Auth JS is working");

import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const forgotPassword = document.getElementById("forgot-password");


if(forgotPassword){

    forgotPassword.addEventListener("click", async(e)=>{

        e.preventDefault();

        const email = document.getElementById("email").value;


        if(!email){

            alert("Enter your email first");

            return;

        }


        try{

            await sendPasswordResetEmail(auth, email);

            alert("Password reset link sent to your email");


        }catch(error){

            alert(error.message);

        }

    });

}
/* ==========================
   PROTECT HOME PAGE
========================== */

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const currentPage = window.location.pathname;


if(currentPage.includes("index.html") || currentPage.endsWith("/")){

    onAuthStateChanged(auth, (user)=>{

        if(!user){

            window.location.href = "login.html";

        }

    });

}