// ============================================
// FRAUD LOGIN DETECTION SYSTEM - LOGIN PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Get form elements
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const resetBtn = document.getElementById('resetBtn');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');

    // Form submission handler
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        if (validateForm()) {
            // Simulate login success
            const username = usernameInput.value.trim();
            
            // Store user info in session storage (simulated)
            sessionStorage.setItem('currentUser', username);
            sessionStorage.setItem('isLoggedIn', 'true');
            
            // Show success message
            showSuccessMessage('Login successful! Redirecting to dashboard...');
            
            // Redirect to dashboard after delay
            setTimeout(function() {
                window.location.href = 'dashboard.html';
            }, 1500);
        }
    });

    // Reset button handler
    resetBtn.addEventListener('click', function() {
        clearForm();
        clearErrors();
    });

    // Validate form function
    function validateForm() {
        let isValid = true;
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Validate username
        if (username === '') {
            usernameError.classList.add('show');
            usernameInput.style.borderColor = '#dc3545';
            isValid = false;
        }
        
        // Validate password
        if (password === '') {
            passwordError.classList.add('show');
            passwordInput.style.borderColor = '#dc3545';
            isValid = false;
        }
        
        return isValid;
    }

    // Clear errors function
    function clearErrors() {
        usernameError.classList.remove('show');
        passwordError.classList.remove('show');
        usernameInput.style.borderColor = '#d0d0d0';
        passwordInput.style.borderColor = '#d0d0d0';
    }

    // Clear form function
    function clearForm() {
        usernameInput.value = '';
        passwordInput.value = '';
    }

    // Show success message function
    function showSuccessMessage(message) {    
        // Create success message element
        const successDiv = document.createElement('div');
        successDiv.className = 'message message-success show';
        successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        
        // Insert before form
        loginForm.parentNode.insertBefore(successDiv, loginForm);
        
        // Remove after 3 seconds
        setTimeout(function() {
            successDiv.remove();
        }, 3000);
    }

    // Input event listeners to clear errors on typing
    usernameInput.addEventListener('input', function() {
        if (usernameError.classList.contains('show')) {
            usernameError.classList.remove('show');
            usernameInput.style.borderColor = '#d0d0d0';
        }
    });

    passwordInput.addEventListener('input', function() {
        if (passwordError.classList.contains('show')) {
            passwordError.classList.remove('show');
            passwordInput.style.borderColor = '#d0d0d0';
        }   
    });
});
