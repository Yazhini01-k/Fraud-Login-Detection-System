// ============================================
// FRAUD LOGIN DETECTION SYSTEM - NOTIFICATIONS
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
    
    // Initialize notifications array with sample data
    let notifications = [
        { id: 1, username: 'admin', title: 'System Update', message: 'System maintenance scheduled for tonight at 11 PM', notificationDate: '2024-01-15' },
        { id: 2, username: 'security', title: 'Security Alert', message: 'New fraud rule has been activated successfully', notificationDate: '2024-01-14' },
        { id: 3, username: 'user1', title: 'Login Notification', message: 'New device detected on your account. Please verify.', notificationDate: '2024-01-13' }
    ];
    
    let nextId = 4;
    let deleteNotificationId = null;
    
    // Get form elements
    const notificationForm = document.getElementById('notificationForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchNotification = document.getElementById('searchNotification');
    
    // Render initial table
    renderTable(notifications);
    
    // Form submission handler
    notificationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const notificationId = document.getElementById('notificationId').value;
            
            if (notificationId) {
                // Update existing notification
                updateRecord(parseInt(notificationId));
            } else {
                // Add new notification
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
    searchNotification.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteNotificationId) {
            deleteRecord(deleteNotificationId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteNotificationId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteNotificationId = null;
    });
    
    // Add record function
    function addRecord() {
        const newNotification = {
            id: nextId++,
            username: document.getElementById('username').value.trim(),
            title: document.getElementById('notificationTitle').value.trim(),
            message: document.getElementById('message').value.trim(),
            notificationDate: document.getElementById('notificationDate').value
        };
        
        notifications.push(newNotification);
        renderTable(notifications);
        clearForm();
        showSuccessMessage('Notification sent successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const notification = notifications.find(n => n.id === id);
        if (notification) {
            document.getElementById('notificationId').value = notification.id;
            document.getElementById('username').value = notification.username;
            document.getElementById('notificationTitle').value = notification.title;
            document.getElementById('message').value = notification.message;
            document.getElementById('notificationDate').value = notification.notificationDate;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update Notification';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = notifications.findIndex(n => n.id === id);
        if (index !== -1) {
            notifications[index] = {
                id: id,
                username: document.getElementById('username').value.trim(),
                title: document.getElementById('notificationTitle').value.trim(),
                message: document.getElementById('message').value.trim(),
                notificationDate: document.getElementById('notificationDate').value
            };
            
            renderTable(notifications);
            clearForm();
            showSuccessMessage('Notification updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        notifications = notifications.filter(n => n.id !== id);
        renderTable(notifications);
        showSuccessMessage('Notification deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteNotificationId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('notificationId').value = '';
        document.getElementById('username').value = '';
        document.getElementById('notificationTitle').value = '';
        document.getElementById('message').value = '';
        document.getElementById('notificationDate').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Notification';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchNotification.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(notifications);
            return;
        }
        
        const filteredNotifications = notifications.filter(notification => 
            notification.username.toLowerCase().includes(searchTerm) ||
            notification.title.toLowerCase().includes(searchTerm) ||
            notification.message.toLowerCase().includes(searchTerm) ||
            notification.notificationDate.includes(searchTerm)
        );
        
        renderTable(filteredNotifications);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('notificationTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No notifications found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(notification => `
            <tr>
                <td>${notification.username}</td>
                <td>${notification.title}</td>
                <td>${notification.message}</td>
                <td>${notification.notificationDate}</td>
                <td>
                    <button class="action-btn action-btn-edit" onclick="editRecord(${notification.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${notification.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            </tr>
        `).join('');
    }
    
    // Validate form function
    function validateForm() {
        let isValid = true;
        clearErrors();
        
        const username = document.getElementById('username').value.trim();
        const title = document.getElementById('notificationTitle').value.trim();
        const message = document.getElementById('message').value.trim();
        const notificationDate = document.getElementById('notificationDate').value;
        
        if (username === '') {
            showError('usernameError', 'username');
            isValid = false;
        }
        
        if (title === '') {
            showError('notificationTitleError', 'notificationTitle');
            isValid = false;
        }
        
        if (message === '') {
            showError('messageError', 'message');
            isValid = false;
        }
        
        if (notificationDate === '') {
            showError('notificationDateError', 'notificationDate');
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
        
        const inputElements = document.querySelectorAll('input, select, textarea');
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
