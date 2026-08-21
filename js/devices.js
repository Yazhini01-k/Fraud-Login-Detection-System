// ============================================
// FRAUD LOGIN DETECTION SYSTEM - DEVICE MANAGEMENT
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
    
    // Initialize devices array with sample data
    let devices = [
        { id: 1, deviceName: 'Admin Laptop', deviceType: 'Laptop', operatingSystem: 'Windows 11', browser: 'Chrome', trusted: 'Yes' },
        { id: 2, deviceName: 'Office Desktop', deviceType: 'Desktop', operatingSystem: 'Windows 10', browser: 'Firefox', trusted: 'Yes' },
        { id: 3, deviceName: 'Mobile Device', deviceType: 'Mobile', operatingSystem: 'iOS', browser: 'Safari', trusted: 'No' },
        { id: 4, deviceName: 'Home Laptop', deviceType: 'Laptop', operatingSystem: 'macOS', browser: 'Chrome', trusted: 'Yes' },
        { id: 5, deviceName: 'Tablet Device', deviceType: 'Tablet', operatingSystem: 'Android', browser: 'Chrome', trusted: 'No' }
    ];
    
    let nextId = 6;
    let deleteDeviceId = null;
    
    // Get form elements
    const deviceForm = document.getElementById('deviceForm');
    const submitBtn = document.getElementById('submitBtn');
    const clearBtn = document.getElementById('clearBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchDevice = document.getElementById('searchDevice');
    
    // Render initial table
    renderTable(devices);
    
    // Form submission handler
    deviceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const deviceId = document.getElementById('deviceId').value;
            
            if (deviceId) {
                // Update existing device
                updateRecord(parseInt(deviceId));
            } else {
                // Add new device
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
    searchDevice.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchRecord();
        }
    });
    
    // Confirmation dialog handlers
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        if (deleteDeviceId) {
            deleteRecord(deleteDeviceId);
            document.getElementById('confirmDialog').classList.remove('show');
            deleteDeviceId = null;
        }
    });
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
        document.getElementById('confirmDialog').classList.remove('show');
        deleteDeviceId = null;
    });
    
    // Add record function
    function addRecord() {
        const newDevice = {
            id: nextId++,
            deviceName: document.getElementById('deviceName').value.trim(),
            deviceType: document.getElementById('deviceType').value,
            operatingSystem: document.getElementById('operatingSystem').value.trim(),
            browser: document.getElementById('browser').value.trim(),
            trusted: document.getElementById('trusted').value
        };
        
        devices.push(newDevice);
        renderTable(devices);
        clearForm();
        showSuccessMessage('Device added successfully!');
    }
    
    // Edit record function
    function editRecord(id) {
        const device = devices.find(d => d.id === id);
        if (device) {
            document.getElementById('deviceId').value = device.id;
            document.getElementById('deviceName').value = device.deviceName;
            document.getElementById('deviceType').value = device.deviceType;
            document.getElementById('operatingSystem').value = device.operatingSystem;
            document.getElementById('browser').value = device.browser;
            document.getElementById('trusted').value = device.trusted;
            
            submitBtn.innerHTML = '<i class="fas fa-edit"></i> Update Device';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-success');
        }
    }
    
    // Update record function
    function updateRecord(id) {
        const index = devices.findIndex(d => d.id === id);
        if (index !== -1) {
            devices[index] = {
                id: id,
                deviceName: document.getElementById('deviceName').value.trim(),
                deviceType: document.getElementById('deviceType').value,
                operatingSystem: document.getElementById('operatingSystem').value.trim(),
                browser: document.getElementById('browser').value.trim(),
                trusted: document.getElementById('trusted').value
            };
            
            renderTable(devices);
            clearForm();
            showSuccessMessage('Device updated successfully!');
        }
    }
    
    // Delete record function (called after confirmation)
    function deleteRecord(id) {
        devices = devices.filter(d => d.id !== id);
        renderTable(devices);
        showSuccessMessage('Device deleted successfully!');
    }
    
    // Show confirmation dialog
    function showConfirmDialog(id) {
        deleteDeviceId = id;
        document.getElementById('confirmDialog').classList.add('show');
    }
    
    // Clear form function
    function clearForm() {
        document.getElementById('deviceId').value = '';
        document.getElementById('deviceName').value = '';
        document.getElementById('deviceType').value = '';
        document.getElementById('operatingSystem').value = '';
        document.getElementById('browser').value = '';
        document.getElementById('trusted').value = '';
        
        submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Device';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        
        clearErrors();
    }
    
    // Search record function
    function searchRecord() {
        const searchTerm = searchDevice.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderTable(devices);
            return;
        }
        
        const filteredDevices = devices.filter(device => 
            device.deviceName.toLowerCase().includes(searchTerm) ||
            device.deviceType.toLowerCase().includes(searchTerm) ||
            device.operatingSystem.toLowerCase().includes(searchTerm) ||
            device.browser.toLowerCase().includes(searchTerm) ||
            device.trusted.toLowerCase().includes(searchTerm)
        );
        
        renderTable(filteredDevices);
    }
    
    // Render table function
    function renderTable(data) {
        const tableBody = document.getElementById('deviceTableBody');
        
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No devices found</td></tr>';
            return;
        }
        
        tableBody.innerHTML = data.map(device => {
            const trustedClass = device.trusted === 'Yes' ? 'badge-success' : 'badge-danger';
            
            return `
                <tr>
                    <td>${device.deviceName}</td>
                    <td>${device.deviceType}</td>
                    <td>${device.operatingSystem}</td>
                    <td>${device.browser}</td>
                    <td><span class="badge ${trustedClass}">${device.trusted}</span></td>
                    <td>
                        <button class="action-btn action-btn-edit" onclick="editRecord(${device.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn action-btn-delete" onclick="showConfirmDialog(${device.id})">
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
        
        const deviceName = document.getElementById('deviceName').value.trim();
        const deviceType = document.getElementById('deviceType').value;
        const operatingSystem = document.getElementById('operatingSystem').value.trim();
        const browser = document.getElementById('browser').value.trim();
        const trusted = document.getElementById('trusted').value;
        
        if (deviceName === '') {
            showError('deviceNameError', 'deviceName');
            isValid = false;
        }
        
        if (deviceType === '') {
            showError('deviceTypeError', 'deviceType');
            isValid = false;
        }
        
        if (operatingSystem === '') {
            showError('operatingSystemError', 'operatingSystem');
            isValid = false;
        }
        
        if (browser === '') {
            showError('browserError', 'browser');
            isValid = false;
        }
        
        if (trusted === '') {
            showError('trustedError', 'trusted');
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
