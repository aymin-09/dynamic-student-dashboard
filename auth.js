// --- DOM Elements ---
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotForm = document.getElementById('forgotForm');

const toRegister = document.getElementById('toRegister');
const toLogin = document.getElementById('toLogin');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const backToLogin = document.getElementById('backToLogin');

// --- Form Panel Toggling Operations ---
function showForm(formToShow) {
    [loginForm, registerForm, forgotForm].forEach(form => {
        form.classList.remove('active');
    });
    // Tiny delay to trigger CSS entry transition
    setTimeout(() => {
        formToShow.classList.add('active');
    }, 150);
}

toRegister.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(registerForm);
});

toLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(loginForm);
});

forgotPasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(forgotForm);
});

backToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showForm(loginForm);
});

// --- Local Storage Logic (Simulating Database Functions) ---
const getUsers = () => JSON.parse(localStorage.getItem('registeredUsers')) || [];

// 1. Submit Registration
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    const users = getUsers();

    // Check if user exists
    if (users.find(user => user.email === email)) {
        alert("This email is already registered.");
        return;
    }

    // Save New User
    users.push({ name, email, password });
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert("Registration Successful! You can now log in.");
    registerForm.reset();
    showForm(loginForm);
});

// 2. Submit Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const activeUser = users.find(user => user.email === email && user.password === password);

    if (activeUser) {
        // Save current session and redirect to dynamic dashboard page
        localStorage.setItem('activeSession', JSON.stringify(activeUser));
        alert(`Welcome, ${activeUser.name}! Opening your dashboard.`);
        window.location.href = 'dashboard.html'; // Points to your dashboard page!
    } else {
        alert("Invalid email credentials or password.");
    }
});

// 3. Submit Reset Password
forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('resetEmail').value;
    const newPassword = document.getElementById('resetNewPassword').value;

    const users = getUsers();
    const userIndex = users.findIndex(user => user.email === email);

    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        alert("Password updated successfully! Redirecting to login.");
        forgotForm.reset();
        showForm(loginForm);
    } else {
        alert("We couldn't find an account registered with that email address.");
    }
});