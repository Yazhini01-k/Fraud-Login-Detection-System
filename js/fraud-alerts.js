// ============================================
// FRAUD LOGIN DETECTION SYSTEM - FRAUD ALERTS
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
    
    // Initialize fraud alerts array with sample data
    let fraudAlerts = [
        { id: 1, username: 'user2', alertType: 'Multiple Failed Login', riskLevel: 'High', description: 'User attempted 5 failed logins from different IPs', alertDate: '2024-01-15', status: 'Pending' },
        { id: 2, username: 'user3', alertType: 'New Device Login', riskLevel: 'Medium', description: 'Login detected from previously unseen device', alertDate: '2024-01-14', status: 'Resolved' },
        { id: 3, username: 'user1', alertType: 'Unknown Location', riskLevel: 'High', description: 'Login from unusual geographic location', alertDate: '2024-01-13', status: 'Pending' },
        { id: 4, username: 'user2', alertType: 'Impossible Travel', riskLevel: 'High', description: 'Login from location impossible to reach in time', alertDate: '2024-01-12', status: 'Resolved' }
    ];
    
    let nextId = 5;
    let deleteAlertId = null;
    
    // Get form elements
    const fraudAlertForm = document.getElementById('fraudAlertForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchAlert = document.getElementById('searchAlert');
    
    // Render initial table
    renderTable(fraudAlerts);
    
    // Form submission handler
    fraudAlertForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const alertId = document.getElementById('alertId').value;
            
            if (alertId) {
                // Update existing alert
                updateRecord(parseInt(alertId));
            } else {
                // Add new alert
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
    searchAlert.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteAlertId) {
            deleteRecord(deleteAlertId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteAlertId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteAlertId = null;
    });
    
    // Add record function
    function addRecord() {
        const newAlert = {
            id: nextId++,
            username: document.getElementById('username').value.trim(),
            alertType: document.getElementById('alertType').value.trim(),
            riskLevel: document.getElementById('riskLevel').value,
            description: document.getElementById('description').value.trim(),
            alertDate: document.getElementById('alertDate').value,
            status: document.getElementById('status').value
        };
        
        fraudAlerts.push(newAlert);
        renderTable(fraudAlerts);
        clearForm();
        showSuccessMessage('Fraud alert added successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const alert = fraudAlerts.find(a => a.id === id);
        if (alert) {
            document.getElementById('alertId').value = alert.id;
            document.getElementById('username').value = alert.username;
            document.getElementById('alertType').value = alert.alertType;
            document.getElementById('riskLevel').value = alert.riskLevel;
            document.getElementById('description').value = alert.description;
            document.getElementById('alertDate').value = alert.alertDate;
            document.getElementById('status').value = alert.status;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update Alert';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = fraudAlerts.findIndex(a => a.id === id);
        if (index !== -1) {
            fraudAlerts[index] = {
                id: id,
                username: document.getElementById('username').value.trim(),
                alertType: document.getElementById('alertType').value.trim(),
                riskLevel: document.getElementById('riskLevel').value,
                description: document.getElementById('description').value.trim(),
                alertDate: document.getElementById('alertDate').value,
                status: document.getElementById('status').value
            };
            
            renderTable(fraudAlerts);
            clearForm();
            showSuccessMessage('Fraud alert updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        fraudAlerts = fraudAlerts.filter(a => a.id !== id);
        renderTable(fraudAlerts);
        showSuccessMessage('Fraud alert deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteAlertId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('alertId').value = '';
        document.getElementById('username').value = '';
        document.getElementById('alertType').value = '';
        document.getElementById('riskLevel').value = '';
        document.getElementById('description').value = '';
        document.getElementById('alertDate').value = '';
        document.getElementById('status').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Alert';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchAlert.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(fraudAlerts);
            return;
        }
        
        const filteredAlerts = fraudAlerts.filter(alert => 
            alert.username.toLowerCase().includes(searchTerm) ||
            alert.alertType.toLowerCase().includes(searchTerm) ||
            alert.riskLevel.toLowerCase().includes(searchTerm) ||
            alert.description.toLowerCase().includes(searchTerm) ||
            alert.alertDate.includes(searchTerm) ||
            alert.status.toLowerCase().includes(searchTerm)
        );
        
        renderTable(filteredAlerts);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('fraudAlertTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No fraud alerts found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(alert => {
            const riskClass = alert.riskLevel === 'High' ? 'badge-danger' : 
                             alert.riskLevel === 'Medium' ? 'badge-warning' : 'badge-success';
            const statusClass = alert.status === 'Pending' ? 'badge-warning' : 'badge-success';
            
            return `
                <tr>
                    <td>${alert.username}</td>
                    <td>${alert.alertType}</td>
                    <td><span class="badge ${riskClass}">${alert.riskLevel}</span></td>
                    <td>${alert.description}</td>
                    <td>${alert.alertDate}</td>
                    <td><span class="badge ${statusClass}">${alert.status}</span></td>
                    <td>
                        <button class="action-btn action-btn-edit" onclick="editRecord(${alert.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${alert.id})">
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
        const alertType = document.getElementById('alertType').value.trim();
        const riskLevel = document.getElementById('riskLevel').value;
        const description = document.getElementById('description').value.trim();
        const alertDate = document.getElementById('alertDate').value;
        const status = document.getElementById('status').value;
        
        if (username === '') {
            showError('usernameError', 'username');
            isValid = false;
        }
        
        if (alertType === '') {
            showError('alertTypeError', 'alertType');
            isValid = false;
        }
        
        if (riskLevel === '') {
            showError('riskLevelError', 'riskLevel');
            isValid = false;
        }
        
        if (description === '') {
            showError('descriptionError', 'description');
            isValid = false;
        }
        
        if (alertDate === '') {
            showError('alertDateError', 'alertDate');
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
