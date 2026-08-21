// ============================================
// FRAUD LOGIN DETECTION SYSTEM - SETTINGS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'index.html';
        return;
    }
    
    // Set profile name
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        document.getElementById('profileName').textContent = currentUser;
    }
    
    // Menu toggle for mobile
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
        sessionStorage.clear();
        window.location.href = 'index.html';
    });
    
    // Default settings values
    const defaultSettings = {
        enableOTP: true,
        enableEmailAlerts: true,
        enableSMSAlerts: false,
        maxFailedAttempts: 5,
        sessionTimeout: 30,
        enable2FA: false,
        enableIPWhitelist: false,
        enableGeoTracking: true,
        enablePasswordComplexity: true
    };
    
    // Get form elements
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const resetSettingsBtn = document.getElementById('resetSettingsBtn');
    
    // Load saved settings from sessionStorage or use defaults
    loadSettings();
    
    // Save settings button handler
    saveSettingsBtn.addEventListener('click', function() {
        saveSettings();
    });
    
    // Reset settings button handler
    resetSettingsBtn.addEventListener('click', function() {
        resetSettings();
    });
    
    // Load settings function
    function loadSettings() {
        const savedSettings = sessionStorage.getItem('securitySettings');
        
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            
            document.getElementById('enableOTP').checked = settings.enableOTP;
            document.getElementById('enableEmailAlerts').checked = settings.enableEmailAlerts;
            document.getElementById('enableSMSAlerts').checked = settings.enableSMSAlerts;
            document.getElementById('maxFailedAttempts').value = settings.maxFailedAttempts;
            document.getElementById('sessionTimeout').value = settings.sessionTimeout;
            document.getElementById('enable2FA').checked = settings.enable2FA;
            document.getElementById('enableIPWhitelist').checked = settings.enableIPWhitelist;
            document.getElementById('enableGeoTracking').checked = settings.enableGeoTracking;
            document.getElementById('enablePasswordComplexity').checked = settings.enablePasswordComplexity;
        } else {
            // Use default values
            document.getElementById('enableOTP').checked = defaultSettings.enableOTP;
            document.getElementById('enableEmailAlerts').checked = defaultSettings.enableEmailAlerts;
            document.getElementById('enableSMSAlerts').checked = defaultSettings.enableSMSAlerts;
            document.getElementById('maxFailedAttempts').value = defaultSettings.maxFailedAttempts;
            document.getElementById('sessionTimeout').value = defaultSettings.sessionTimeout;
            document.getElementById('enable2FA').checked = defaultSettings.enable2FA;
            document.getElementById('enableIPWhitelist').checked = defaultSettings.enableIPWhitelist;
            document.getElementById('enableGeoTracking').checked = defaultSettings.enableGeoTracking;
            document.getElementById('enablePasswordComplexity').checked = defaultSettings.enablePasswordComplexity;
        }
    }
    
    // Save settings function
    function saveSettings() {
        const settings = {
            enableOTP: document.getElementById('enableOTP').checked,
            enableEmailAlerts: document.getElementById('enableEmailAlerts').checked,
            enableSMSAlerts: document.getElementById('enableSMSAlerts').checked,
            maxFailedAttempts: parseInt(document.getElementById('maxFailedAttempts').value),
            sessionTimeout: parseInt(document.getElementById('sessionTimeout').value),
            enable2FA: document.getElementById('enable2FA').checked,
            enableIPWhitelist: document.getElementById('enableIPWhitelist').checked,
            enableGeoTracking: document.getElementById('enableGeoTracking').checked,
            enablePasswordComplexity: document.getElementById('enablePasswordComplexity').checked
        };
        
        // Validate numeric inputs
        if (settings.maxFailedAttempts < 1 || settings.maxFailedAttempts > 10) {
            showErrorMessage('Maximum failed attempts must be between 1 and 10');
            return;
        }
        
        if (settings.sessionTimeout < 5 || settings.sessionTimeout > 120) {
            showErrorMessage('Session timeout must be between 5 and 120 minutes');
            return;
        }
        
        // Save to sessionStorage
        sessionStorage.setItem('securitySettings', JSON.stringify(settings));
        
        showSuccessMessage('Settings saved successfully!');
    }
    
    // Reset settings function
    function resetSettings() {
        document.getElementById('enableOTP').checked = defaultSettings.enableOTP;
        document.getElementById('enableEmailAlerts').checked = defaultSettings.enableEmailAlerts;
        document.getElementById('enableSMSAlerts').checked = defaultSettings.enableSMSAlerts;
        document.getElementById('maxFailedAttempts').value = defaultSettings.maxFailedAttempts;
        document.getElementById('sessionTimeout').value = defaultSettings.sessionTimeout;
        document.getElementById('enable2FA').checked = defaultSettings.enable2FA;
        document.getElementById('enableIPWhitelist').checked = defaultSettings.enableIPWhitelist;
        document.getElementById('enableGeoTracking').checked = defaultSettings.enableGeoTracking;
        document.getElementById('enablePasswordComplexity').checked = defaultSettings.enablePasswordComplexity;
        
        // Clear saved settings
        sessionStorage.removeItem('securitySettings');
        
        showSuccessMessage('Settings reset to default values!');
    }
    
    // Show success message function
    function showSuccessMessage(message) {
        const successMessage = document.getElementById('successMessage');
        const successMessageText = document.getElementById('successMessageText');
        
        successMessageText.textContent = message;
        successMessage.classList.remove('message-error');
        successMessage.classList.add('message-success');
        successMessage.classList.add('show');
        
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 3000);
    }
    
    // Show error message function
    function showErrorMessage(message) {
        const successMessage = document.getElementById('successMessage');
        const successMessageText = document.getElementById('successMessageText');
        
        successMessageText.textContent = message;
        successMessage.classList.remove('message-success');
        successMessage.classList.add('message-error');
        successMessage.classList.add('show');
        
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 3000);
    }
});
