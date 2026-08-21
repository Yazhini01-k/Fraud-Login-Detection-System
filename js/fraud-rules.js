// ============================================
// FRAUD LOGIN DETECTION SYSTEM - FRAUD RULES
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
    
    // Initialize fraud rules array with sample data
    let fraudRules = [
        { id: 1, ruleName: 'Multiple Failed Login', description: 'Detect multiple failed login attempts', thresholdValue: 5, action: 'Lock Account' },
        { id: 2, ruleName: 'New Device Login', description: 'Detect login from new device', thresholdValue: 1, action: 'Send Alert' },
        { id: 3, ruleName: 'Unknown Location', description: 'Detect login from unknown location', thresholdValue: 1, action: 'OTP Verification' },
        { id: 4, ruleName: 'Impossible Travel', description: 'Detect impossible travel between logins', thresholdValue: 1, action: 'Lock Account' }
    ];
    
    let nextId = 5;
    let deleteRuleId = null;
    
    // Get form elements
    const fraudRuleForm = document.getElementById('fraudRuleForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchRule = document.getElementById('searchRule');
    
    // Render initial table
    renderTable(fraudRules);
    
    // Form submission handler
    fraudRuleForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const ruleId = document.getElementById('ruleId').value;
            
            if (ruleId) {
                // Update existing rule
                updateRecord(parseInt(ruleId));
            } else {
                // Add new rule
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
    searchRule.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteRuleId) {
            deleteRecord(deleteRuleId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteRuleId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteRuleId = null;
    });
    
    // Add record function
    function addRecord() {
        const newRule = {
            id: nextId++,
            ruleName: document.getElementById('ruleName').value.trim(),
            description: document.getElementById('description').value.trim(),
            thresholdValue: parseInt(document.getElementById('thresholdValue').value),
            action: document.getElementById('action').value
        };
        
        fraudRules.push(newRule);
        renderTable(fraudRules);
        clearForm();
        showSuccessMessage('Fraud rule added successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const rule = fraudRules.find(r => r.id === id);
        if (rule) {
            document.getElementById('ruleId').value = rule.id;
            document.getElementById('ruleName').value = rule.ruleName;
            document.getElementById('description').value = rule.description;
            document.getElementById('thresholdValue').value = rule.thresholdValue;
            document.getElementById('action').value = rule.action;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update Rule';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = fraudRules.findIndex(r => r.id === id);
        if (index !== -1) {
            fraudRules[index] = {
                id: id,
                ruleName: document.getElementById('ruleName').value.trim(),
                description: document.getElementById('description').value.trim(),
                thresholdValue: parseInt(document.getElementById('thresholdValue').value),
                action: document.getElementById('action').value
            };
            
            renderTable(fraudRules);
            clearForm();
            showSuccessMessage('Fraud rule updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        fraudRules = fraudRules.filter(r => r.id !== id);
        renderTable(fraudRules);
        showSuccessMessage('Fraud rule deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteRuleId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('ruleId').value = '';
        document.getElementById('ruleName').value = '';
        document.getElementById('description').value = '';
        document.getElementById('thresholdValue').value = '';
        document.getElementById('action').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Rule';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchRule.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(fraudRules);
            return;
        }
        
        const filteredRules = fraudRules.filter(rule => 
            rule.ruleName.toLowerCase().includes(searchTerm) ||
            rule.description.toLowerCase().includes(searchTerm) ||
            rule.action.toLowerCase().includes(searchTerm) ||
            rule.thresholdValue.toString().includes(searchTerm)
        );
        
        renderTable(filteredRules);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('fraudRuleTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No fraud rules found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(rule => `
            <tr>
                <td>${rule.ruleName}</td>
                <td>${rule.description}</td>
                <td>${rule.thresholdValue}</td>
                <td><span class="badge badge-primary">${rule.action}</span></td>
                <td>
                    <button class="action-btn action-btn-edit" onclick="editRecord(${rule.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${rule.id})">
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
        
        const ruleName = document.getElementById('ruleName').value.trim();
        const description = document.getElementById('description').value.trim();
        const thresholdValue = document.getElementById('thresholdValue').value;
        const action = document.getElementById('action').value;
        
        if (ruleName === '') {
            showError('ruleNameError', 'ruleName');
            isValid = false;
        }
        
        if (description === '') {
            showError('descriptionError', 'description');
            isValid = false;
        }
        
        if (thresholdValue === '' || parseInt(thresholdValue) < 1) {
            showError('thresholdValueError', 'thresholdValue');
            isValid = false;
        }
        
        if (action === '') {
            showError('actionError', 'action');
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
