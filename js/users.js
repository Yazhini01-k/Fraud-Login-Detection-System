// ============================================
// FRAUD LOGIN DETECTION SYSTEM - USER MANAGEMENT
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
    
    // Initialize users array with sample data
    let users = [
        { id: 1, username: 'admin', fullName: 'Admin User', email: 'admin@system.com', phone: '123-456-7890', password: 'admin123', role: 'Admin', status: 'Active' },
        { id: 2, username: 'security', fullName: 'Security Officer', email: 'security@system.com', phone: '234-567-8901', password: 'security123', role: 'Security Officer', status: 'Active' },
        { id: 3, username: 'user1', fullName: 'John Doe', email: 'john@system.com', phone: '345-678-9012', password: 'user123', role: 'User', status: 'Active' },
        { id: 4, username: 'user2', fullName: 'Jane Smith', email: 'jane@system.com', phone: '456-789-0123', password: 'user123', role: 'User', status: 'Inactive' },
        { id: 5, username: 'user3', fullName: 'Bob Johnson', email: 'bob@system.com', phone: '567-890-1234', password: 'user123', role: 'User', status: 'Locked' }
    ];
    
    let nextId = 6;
    let deleteUserId = null;
    
    // Get form elements
    const userForm = document.getElementById('userForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchUser = document.getElementById('searchUser');
    
    // Render initial table
    renderTable(users);
    
    // Form submission handler
    userForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const userId = document.getElementById('userId').value;
            
            if (userId) {
                // Update existing user
                updateRecord(parseInt(userId));
            } else {
                // Add new user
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
    searchUser.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteUserId) {
            deleteRecord(deleteUserId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteUserId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteUserId = null;
    });
    
    // Add record function
    function addRecord() {
        const newUser = {
            id: nextId++,
            username: document.getElementById('username').value.trim(),
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            password: document.getElementById('password').value.trim(),
            role: document.getElementById('role').value,
            status: document.getElementById('status').value
        };
        
        users.push(newUser);
        renderTable(users);
        clearForm();
        showSuccessMessage('User added successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const user = users.find(u => u.id === id);
        if (user) {
            document.getElementById('userId').value = user.id;
            document.getElementById('username').value = user.username;
            document.getElementById('fullName').value = user.fullName;
            document.getElementById('email').value = user.email;
            document.getElementById('phone').value = user.phone;
            document.getElementById('password').value = user.password;
            document.getElementById('role').value = user.role;
            document.getElementById('status').value = user.status;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update User';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = {
                id: id,
                username: document.getElementById('username').value.trim(),
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                password: document.getElementById('password').value.trim(),
                role: document.getElementById('role').value,
                status: document.getElementById('status').value
            };
            
            renderTable(users);
            clearForm();
            showSuccessMessage('User updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        users = users.filter(u => u.id !== id);
        renderTable(users);
        showSuccessMessage('User deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteUserId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('userId').value = '';
        document.getElementById('username').value = '';
        document.getElementById('fullName').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('password').value = '';
        document.getElementById('role').value = '';
        document.getElementById('status').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add User';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchUser.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(users);
            return;
        }
        
        const filteredUsers = users.filter(user => 
            user.username.toLowerCase().includes(searchTerm) ||
            user.fullName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm) ||
            user.status.toLowerCase().includes(searchTerm)
        );
        
        renderTable(filteredUsers);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('userTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No users found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(user => {
            const statusClass = user.status === 'Active' ? 'badge-success' : 
                               user.status === 'Inactive' ? 'badge-secondary' : 'badge-danger';
            
            return `
                <tr>
                    <td>${user.username}</td>
                    <td>${user.fullName}</td>
                    <td>${user.email}</td>
                    <td>${user.phone || '-'}</td>
                    <td>${user.role}</td>
                    <td><span class="badge ${statusClass}">${user.status}</span></td>
                    <td>
                        <button class="action-btn action-btn-edit" onclick="editRecord(${user.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${user.id})">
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
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const role = document.getElementById('role').value;
        const status = document.getElementById('status').value;
        
        if (username === '') {
            showError('usernameError', 'username');
            isValid = false;
        }
        
        if (fullName === '') {
            showError('fullNameError', 'fullName');
            isValid = false;
        }
        
        if (email === '') {
            showError('emailError', 'email');
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email';
            document.getElementById('emailError').classList.add('show');
            document.getElementById('email').style.borderColor = '#dc3545';
            isValid = false;
        }
        
        if (password === '') {
            showError('passwordError', 'password');
            isValid = false;
        }
        
        if (role === '') {
            showError('roleError', 'role');
            isValid = false;
        }
        
        if (status === '') {
            showError('statusError', 'status');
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
        
        // Reset email error message
        document.getElementById('emailError').textContent = 'Email is required';
    }
    
    // Validate email function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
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
