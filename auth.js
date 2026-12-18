function getUserDatabase() {
    const storedUsers = localStorage.getItem("userArray");
    return storedUsers ? JSON.parse(storedUsers) : [];
}

function displayPassword() {
    const passwordInput = document.getElementById("password");
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
}

function confirmPassword() {
    const confirmInput = document.getElementById("confirmInput");
    confirmInput.type = confirmInput.type === "password" ? "text" : "password";
}

function passwordCaution() {
    const caution = document.getElementById("caution");
    if (caution) {
        caution.style.display = document.getElementById("password").value.length < 8 ? "block" : "none";
    }
}

function signup() {
    const name = document.getElementById("nameOfUser").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmInput = document.getElementById("confirmInput").value;
    const agreedToTerms = document.getElementById("agree").checked;

    if (!name || !email || !password || !confirmInput) {
        alert("All fields are mandatory.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address.");
        return;
    }
    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }
    if (password !== confirmInput) {
        alert("Passwords do not match.");
        return;
    }
    if (!agreedToTerms) {
        alert("Agree to the terms to proceed.");
        return;
    }

    const userDatabase = getUserDatabase();
    const existingUser = userDatabase.find(user => user.userEmail.toLowerCase() === email);
    if (existingUser) {
        alert("Email already in use. Please log in.");
        return;
    }

    userDatabase.push({
        userName: name,
        userEmail: email,
        userPassword: password
    });
    localStorage.setItem("userArray", JSON.stringify(userDatabase));
    alert("Account successfully created. Please log in.");
    window.location.href = "login.html";
}

function login() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("All fields are mandatory.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address.");
        return;
    }

    const userDatabase = getUserDatabase();
    const existingUser = userDatabase.find(user => user.userEmail.toLowerCase() === email);
    if (!existingUser) {
        alert("Account does not exist. Please sign up first.");
        return;
    }
    if (existingUser.userPassword !== password) {
        alert("Incorrect password.");
        return;
    }

    localStorage.setItem("loggedInUser", existingUser.userName);
    localStorage.setItem("loggedInEmail", existingUser.userEmail);
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "dashboard.html";
}

function navigateToLogin() {
    window.location.href = "login.html";
}

function navigateToSignup() {
    window.location.href = "signup.html";
}

function navigateToForgotPassword() {
    alert("Password reset is not available in this demo.");
}
