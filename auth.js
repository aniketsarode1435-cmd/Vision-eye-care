import { auth } from './firebase-config.js';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

console.log("Auth script loaded");

// --- Select Elements ---
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn'); // For index page if needed

// --- Login Handler ---
if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        
        const email = emailInput.value;
        const password = passwordInput.value;
        
        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }

        const originalText = loginBtn.innerText;
        loginBtn.disabled = true;
        loginBtn.innerText = "Signing In...";

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Login Success:", userCredential.user);
            alert("Login Successful!");
            window.location.href = "index.html";
        } catch (error) {
            console.error("Login Error:", error);
            alert("Login Failed: " + error.message);
            loginBtn.disabled = false;
            loginBtn.innerText = originalText;
        }
    });
}

// --- Register Handler ---
if (registerBtn) {
    registerBtn.addEventListener('click', async () => {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmInput = document.getElementById('confirm-password');

        const email = emailInput.value;
        const password = passwordInput.value;
        const confirmPassword = confirmInput.value;

        if (!email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const originalText = registerBtn.innerText;
        registerBtn.disabled = true;
        registerBtn.innerText = "Creating Account...";

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            console.log("Register Success:", userCredential.user);
            alert("Account Created! Redirecting to login...");
            window.location.href = "login.html";
        } catch (error) {
            console.error("Register Error:", error);
            alert("Registration Failed: " + error.message);
            registerBtn.disabled = false;
            registerBtn.innerText = originalText;
        }
    });
}

// --- Logout Handler ---
// This might be used in a shared header or profile page
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            await signOut(auth);
            alert("Signed out successfully.");
            window.location.href = "login.html";
        } catch (error) {
            console.error("Logout Error:", error);
            alert("Logout failed.");
        }
    });
}