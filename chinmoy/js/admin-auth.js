// Check if admin is authenticated
function checkAuth() {
    const currentPath = window.location.pathname;
    const isLoginPage = currentPath.includes('login.html');
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated') === 'true';
    
    if (!isAuthenticated && !isLoginPage) {
        // If not authenticated and not on login page, redirect to login
        window.location.href = 'login.html';
    } else if (isAuthenticated && isLoginPage) {
        // If authenticated and on login page, redirect to dashboard
        window.location.href = 'index.html';
    }
}

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');
    
    // Check authentication status when page loads
    checkAuth();
    
    // If login form exists on the page
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('password').value;
            
            if (password === 'chinmoy9090') {
                // Store authentication status in sessionStorage
                sessionStorage.setItem('adminAuthenticated', 'true');
                window.location.href = 'index.html';
            } else {
                errorMessage.textContent = 'Incorrect password. Please try again.';
                errorMessage.style.display = 'block';
            }
        });
    }
    
    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            firebase.auth().signOut().then(() => {
                window.location.href = 'login.html';
            }).catch((error) => {
                console.error('Logout Error:', error);
            });
        });
    }
});
