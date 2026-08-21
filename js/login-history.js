// ============================================
// FRAUD LOGIN DETECTION SYSTEM - LOGIN HISTORY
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
    
    // Initialize login history array with sample data
    let loginHistory = [
        { id: 1, username: 'admin', device: 'Admin Laptop', browser: 'Chrome', ipAddress: '192.168.1.100', location: 'New York, USA', loginDate: '2024-01-15', loginTime: '09:30', loginStatus: 'Success' },
        { id: 2, username: 'user1', device: 'Mobile Device', browser: 'Safari', ipAddress: '192.168.1.101', location: 'Los Angeles, USA', loginDate: '2024-01-15', loginTime: '10:15', loginStatus: 'Success' },
        { id: 3, username: 'user2', device: 'Home Laptop', browser: 'Firefox', ipAddress: '192.168.1.102', location: 'Chicago, USA', loginDate: '2024-01-15', loginTime: '11:00', loginStatus: 'Failed' },
        { id: 4, username: 'user3', device: 'Office Desktop', browser: 'Chrome', ipAddress: '192.168.1.103', location: 'Houston, USA', loginDate: '2024-01-15', loginTime: '11:45', loginStatus: 'Success' },
        { id: 5, username: 'admin', device: 'Admin Laptop', browser: 'Chrome', ipAddress: '192.168.1.100', location: 'New York, USA', loginDate: '2024-01-15', loginTime: '12:30', loginStatus: 'Success' }
    ];
    
    let nextId = 6;
    let deleteLoginId = null;
    
    // Get form elements
    const loginHistoryForm = document.getElementById('loginHistoryForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchLogin = document.getElementById('searchLogin');
    
    // Render initial table
    renderTable(loginHistory);
    
    // Form submission handler
    loginHistoryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const loginId = document.getElementById('loginId').value;
            
            if (loginId) {
                // Update existing login record
                updateRecord(parseInt(loginId));
            } else {
                // Add new login record
                addRecord();
            }
        }
    });
    
    // Clear button handler
    clearBtn.addEventListener('click', function() {
        clearForm();
    });
    
    // Search button handler
    searchBtn.addEventListener('click', function() {
        searchRecord();
    });
    
    // Search input handler
    searchLogin.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteLoginId) {
            deleteRecord(deleteLoginId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteLoginId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteLoginId = null;
    });
    
    // Add record function
    function addRecord() {
        const newLoginRecord = {
            id: nextId++,
            username: document.getElementById('username').value.trim(),
            device: document.getElementById('device').value.trim(),
            browser: document.getElementById('browser').value.trim(),
            ipAddress: document.getElementById('ipAddress').value.trim(),
            location: document.getElementById('location').value.trim(),
            loginDate: document.getElementById('loginDate').value,
            loginTime: document.getElementById('loginTime').value,
            loginStatus: document.getElementById('loginStatus').value
        };
        
        loginHistory.push(newLoginRecord);
        renderTable(loginHistory);
        clearForm();
        showSuccessMessage('Login record added successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const login = loginHistory.find(l => l.id === id);
        if (login) {
            document.getElementById('loginId').value = login.id;
            document.getElementById('username').value = login.username;
            document.getElementById('device').value = login.device;
            document.getElementById('browser').value = login.browser;
            document.getElementById('ipAddress').value = login.ipAddress;
            document.getElementById('location').value = login.location;
            document.getElementById('loginDate').value = login.loginDate;
            document.getElementById('loginTime').value = login.loginTime;
            document.getElementById('loginStatus').value = login.loginStatus;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update Record';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = loginHistory.findIndex(l => l.id === id);
        if (index !== -1) {
            loginHistory[index] = {
                id: id,
                username: document.getElementById('username').value.trim(),
                device: document.getElementById('device').value.trim(),
                browser: document.getElementById('browser').value.trim(),
                ipAddress: document.getElementById('ipAddress').value.trim(),
                location: document.getElementById('location').value.trim(),
                loginDate: document.getElementById('loginDate').value,
                loginTime: document.getElementById('loginTime').value,
                loginStatus: document.getElementById('loginStatus').value
            };
            
            renderTable(loginHistory);
            clearForm();
            showSuccessMessage('Login record updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        loginHistory = loginHistory.filter(l => l.id !== id);
        renderTable(loginHistory);
        showSuccessMessage('Login record deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteLoginId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('loginId').value = '';
        document.getElementById('username').value = '';
        document.getElementById('device').value = '';
        document.getElementById('browser').value = '';
        document.getElementById('ipAddress').value = '';
        document.getElementById('location').value = '';
        document.getElementById('loginDate').value = '';
        document.getElementById('loginTime').value = '';
        document.getElementById('loginStatus').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Login Record';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchLogin.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(loginHistory);
            return;
        }
        
        const filteredLogins = loginHistory.filter(login => 
            login.username.toLowerCase().includes(searchTerm) ||
            login.device.toLowerCase().includes(searchTerm) ||
            login.browser.toLowerCase().includes(searchTerm) ||
            login.ipAddress.toLowerCase().includes(searchTerm) ||
            login.location.toLowerCase().includes(searchTerm) ||
            login.loginDate.includes(searchTerm) ||
            login.loginTime.includes(searchTerm) ||
            login.loginStatus.toLowerCase().includes(searchTerm)
        );
        
        renderTable(filteredLogins);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('loginHistoryTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No login records found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(login => {
            const statusClass = login.loginStatus === 'Success' ? 'badge-success' : 'badge-danger';
            
            return `
                <tr>
                    <td>${login.username}</td>
                    <td>${login.device}</td>
                    <td>${login.browser}</td>
                    <td>${login.ipAddress}</td>
                    <td>${login.location}</td>
                    <td>${login.loginDate}</td>
                    <td>${login.loginTime}</td>
                    <td><span class="badge ${statusClass}">${login.loginStatus}</span></td>
                    <td>
                        <button class="action-btn action-btn-edit" onclick="editRecord(${login.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${login.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    // Validate form function
    function validateForm() {
        let isValid = true;
        clearErrors();
        
        const username = document.getElementById('username').value.trim();
        const device = document.getElementById('device').value.trim();
        const browser = document.getElementById('browser').value.trim();
        const ipAddress = document.getElementById('ipAddress').value.trim();
        const location = document.getElementById('location').value.trim();
        const loginDate = document.getElementById('loginDate').value;
        const loginTime = document.getElementById('loginTime').value;
        const loginStatus = document.getElementById('loginStatus').value;
        
        if (username === '') {
            showError('usernameError', 'username');
            isValid = false;
        }
        
        if (device === '') {
            showError('deviceError', 'device');
            isValid = false;
        }
        
        if (browser === '') {
            showError('browserError', 'browser');
            isValid = false;
        }
        
        if (ipAddress === '') {
            showError('ipAddressError', 'ipAddress');
            isValid = false;
        }
        
        if (location === '') {
            showError('locationError', 'location');
            isValid = false;
        }
        
        if (loginDate === '') {
            showError('loginDateError', 'loginDate');
            isValid = false;
        }
        
        if (loginTime === '') {
            showError('loginTimeError', 'loginTime');
            isValid = false;
        }
        
        if (loginStatus === '') {
            showError('loginStatusError', 'loginStatus');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Show error function
    function showError(errorId, fieldId) {
        document.getElementById(errorId).classList.add('show');
        document.getElementById(fieldId).style.borderColor = '#dc3545';
    }
    
    // Clear errors function
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.classList.remove('show');
        });
        
        const inputElements = document.querySelectorAll('input, select');
        inputElements.forEach(element => {
            element.style.borderColor = '#d0d0d0';
        });
    }
    
    // Show success message function
    function showSuccessMessage(message) {
        const successMessage = document.getElementById('successMessage');
        const successMessageText = document.getElementById('successMessageText');
        
        successMessageText.textContent = message;
        successMessage.classList.add('show');
        
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 3000);
    }
    
    // Make functions globally accessible
    window.editRecord = editRecord;
    window.showConfirmDialog = showConfirmDialog;
});
