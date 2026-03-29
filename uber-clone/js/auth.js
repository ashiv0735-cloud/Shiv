// Authentication functionality
function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    modal.style.display = 'block';
    
    if (type === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else if (type === 'register' || type === 'driver') {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        
        // Set driver type if driver registration
        if (type === 'driver') {
            document.querySelector('input[name="registerUserType"][value="driver"]').checked = true;
        }
    }
}

function closeModal() {
    document.getElementById('authModal').style.display = 'none';
}

function switchToLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
}

function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.querySelector('input[name="userType"]:checked').value;
    
    // Simulate authentication
    const userData = {
        email: email,
        userType: userType,
        loginTime: new Date().toISOString()
    };
    
    // Store user data in localStorage
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    // Show success message
    alert(`Welcome back! Redirecting to ${userType} dashboard...`);
    
    // Redirect based on user type
    closeModal();
    if (userType === 'rider') {
        window.location.href = 'rider/dashboard.html';
    } else {
        window.location.href = 'driver/dashboard.html';
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const userType = document.querySelector('input[name="registerUserType"]:checked').value;
    
    // Simulate user registration
    const userData = {
        name: name,
        email: email,
        phone: phone,
        userType: userType,
        registrationDate: new Date().toISOString(),
        status: 'active',
        rating: userType === 'driver' ? 5.0 : null,
        completedRides: 0
    };
    
    // Store user data
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    // Store in users list for future reference
    let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    users.push(userData);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    alert(`Registration successful! Welcome to RideNow, ${name}!`);
    
    // Redirect based on user type
    closeModal();
    if (userType === 'rider') {
        window.location.href = 'rider/dashboard.html';
    } else {
        window.location.href = 'driver/dashboard.html';
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Check if user is already logged in
function checkUserAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        // Update navigation to show user info
        updateNavForLoggedInUser(user);
    }
}

function updateNavForLoggedInUser(user) {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.innerHTML = `
        <a href="#home" class="nav-link">Home</a>
        <a href="#services" class="nav-link">Services</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#contact" class="nav-link">Contact</a>
        <span class="user-info">Welcome, ${user.name || user.email}!</span>
        <button class="btn-primary" onclick="goToDashboard('${user.userType}')">Dashboard</button>
        <button class="btn-secondary" onclick="logout()">Logout</button>
    `;
}

function goToDashboard(userType) {
    if (userType === 'rider') {
        window.location.href = 'rider/dashboard.html';
    } else {
        window.location.href = 'driver/dashboard.html';
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
    location.reload();
}

// Initialize auth check on page load
document.addEventListener('DOMContentLoaded', checkUserAuth);
