const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotForm = document.getElementById('forgotForm');

const toRegister = document.getElementById('toRegister');
const toLogin = document.getElementById('toLogin');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const backToLogin = document.getElementById('backToLogin');

// --- Form Switching Transition ---
function showForm(formToShow) {
    [loginForm, registerForm, forgotForm].forEach(form => {
        form.classList.remove('active');
    });
    setTimeout(() => {
        formToShow.classList.add('active');
    }, 150);
}

toRegister.addEventListener('click', (e) => { e.preventDefault(); showForm(registerForm); });
toLogin.addEventListener('click', (e) => { e.preventDefault(); showForm(loginForm); });
forgotPasswordBtn.addEventListener('click', (e) => { e.preventDefault(); showForm(forgotForm); });
backToLogin.addEventListener('click', (e) => { e.preventDefault(); showForm(loginForm); });

// --- Simulation Storage logic ---
const getUsers = () => JSON.parse(localStorage.getItem('registeredUsers')) || [];

// 1. Sign Up Handler
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;

    const users = getUsers();

    if (users.find(user => user.email === email)) {
        alert("⚠️ This email is already registered!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert("🎉 Registered successfully! Now you can log in with this account.");
    registerForm.reset();
    showForm(loginForm);
});

// 2. Login Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const userFound = users.find(user => user.email === email && user.password === password);

    if (userFound) {
        localStorage.setItem('activeSession', JSON.stringify(userFound));
        alert(`👋 Welcome back, ${userFound.name}! Redirecting to dashboard...`);
        window.location.href = 'dashboard.html'; 
    } else {
        alert("❌ Incorrect email or password. Please sign up if you haven't created an account yet!");
    }
});

// 3. Reset Password Handler
forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('resetEmail').value.trim();
    const newPassword = document.getElementById('resetNewPassword').value;

    const users = getUsers();
    const userIndex = users.findIndex(user => user.email === email);

    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        alert("🔐 Password updated successfully! Please log in now.");
        forgotForm.reset();
        showForm(loginForm);
    } else {
        alert("⚠️ Email not found in our system.");
    }
});