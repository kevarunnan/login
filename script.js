// Get form elements
const loginForm = document.getElementById('loginForm');
const userIdInput = document.getElementById('userId');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');

// Handle form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userId = userIdInput.value.trim();
    const password = passwordInput.value;
    
    if (!userId || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Save login attempt to localStorage
    saveLoginAttempt(userId, password);
    
    // Show success message
    showMessage('Login successful!', 'success');
    
    // Clear form
    userIdInput.value = '';
    passwordInput.value = '';
    
    // Clear message after 3 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
        messageDiv.className = 'message';
    }, 3000);
});

// Save login attempt to localStorage
function saveLoginAttempt(userId, password) {
    // Get existing login attempts or initialize empty array
    let loginAttempts = JSON.parse(localStorage.getItem('loginAttempts') || '[]');
    
    // Create login attempt object
    const loginAttempt = {
        userId: userId,
        password: password,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleString()
    };
    
    // Add new attempt to array
    loginAttempts.push(loginAttempt);
    
    // Save back to localStorage (limit to last 100 attempts)
    if (loginAttempts.length > 100) {
        loginAttempts = loginAttempts.slice(-100);
    }
    
    localStorage.setItem('loginAttempts', JSON.stringify(loginAttempts));
    
    // Also update the latest login for easy access
    localStorage.setItem('latestLogin', JSON.stringify(loginAttempt));
}

// Show message to user
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

