// ============================================
// FRAUD LOGIN DETECTION SYSTEM - DASHBOARD PAGE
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
    
    // Initialize dashboard data
    initializeDashboard();
});

// Initialize dashboard with data
function initializeDashboard() {
    // Simulated data arrays (in a real app, these would come from a backend)
    const users = [
        { id: 1, username: 'admin', fullName: 'Admin User', email: 'admin@system.com', role: 'Admin', status: 'Active' },
        { id: 2, username: 'security', fullName: 'Security Officer', email: 'security@system.com', role: 'Security Officer', status: 'Active' },
        { id: 3, username: 'user1', fullName: 'John Doe', email: 'john@system.com', role: 'User', status: 'Active' },
        { id: 4, username: 'user2', fullName: 'Jane Smith', email: 'jane@system.com', role: 'User', status: 'Inactive' },
        { id: 5, username: 'user3', fullName: 'Bob Johnson', email: 'bob@system.com', role: 'User', status: 'Locked' }
    ];
    
    const devices = [
        { id: 1, deviceName: 'Admin Laptop', deviceType: 'Laptop', os: 'Windows 11', browser: 'Chrome', trusted: true },
        { id: 2, deviceName: 'Office Desktop', deviceType: 'Desktop', os: 'Windows 10', browser: 'Firefox', trusted: true },
        { id: 3, deviceName: 'Mobile Device', deviceType: 'Mobile', os: 'iOS', browser: 'Safari', trusted: false },
        { id: 4, deviceName: 'Home Laptop', deviceType: 'Laptop', os: 'macOS', browser: 'Chrome', trusted: true },
        { id: 5, deviceName: 'Tablet Device', deviceType: 'Tablet', os: 'Android', browser: 'Chrome', trusted: false }
    ];
    
    const loginHistory = [
        { id: 1, username: 'admin', device: 'Admin Laptop', location: 'New York, USA', loginTime: '2024-01-15 09:30:00', status: 'Success' },
        { id: 2, username: 'user1', device: 'Mobile Device', location: 'Los Angeles, USA', loginTime: '2024-01-15 10:15:00', status: 'Success' },
        { id: 3, username: 'user2', device: 'Home Laptop', location: 'Chicago, USA', loginTime: '2024-01-15 11:00:00', status: 'Failed' },
        { id: 4, username: 'user3', device: 'Office Desktop', location: 'Houston, USA', loginTime: '2024-01-15 11:45:00', status: 'Success' },
        { id: 5, username: 'admin', device: 'Admin Laptop', location: 'New York, USA', loginTime: '2024-01-15 12:30:00', status: 'Success' }
    ];
    
    const fraudRules = [
        { id: 1, ruleName: 'Multiple Failed Login', description: 'Detect multiple failed login attempts', threshold: 5, action: 'Lock Account' },
        { id: 2, ruleName: 'New Device Login', description: 'Detect login from new device', threshold: 1, action: 'Send Alert' },
        { id: 3, ruleName: 'Unknown Location', description: 'Detect login from unknown location', threshold: 1, action: 'OTP Verification' },
        { id: 4, ruleName: 'Impossible Travel', description: 'Detect impossible travel between logins', threshold: 1, action: 'Lock Account' }
    ];
    
    const fraudAlerts = [
        { id: 1, username: 'user2', alertType: 'Multiple Failed Login', riskLevel: 'High', date: '2024-01-15', status: 'Pending' },
        { id: 2, username: 'user3', alertType: 'New Device Login', riskLevel: 'Medium', date: '2024-01-14', status: 'Resolved' },
        { id: 3, username: 'user1', alertType: 'Unknown Location', riskLevel: 'High', date: '2024-01-13', status: 'Pending' },
        { id: 4, username: 'user2', alertType: 'Impossible Travel', riskLevel: 'High', date: '2024-01-12', status: 'Resolved' }
    ];
    
    const notifications = [
        { id: 1, username: 'admin', title: 'System Update', message: 'System maintenance scheduled', date: '2024-01-15' },
        { id: 2, username: 'security', title: 'Security Alert', message: 'New fraud rule activated', date: '2024-01-14' },
        { id: 3, username: 'user1', title: 'Login Notification', message: 'New device detected', date: '2024-01-13' }
    ];
    
    // Update dashboard cards
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalDevices').textContent = devices.length;
    document.getElementById('totalLogins').textContent = loginHistory.length;
    document.getElementById('failedLogins').textContent = loginHistory.filter(l => l.status === 'Failed').length;
    document.getElementById('totalRules').textContent = fraudRules.length;
    document.getElementById('totalAlerts').textContent = fraudAlerts.length;
    document.getElementById('totalNotifications').textContent = notifications.length;
    document.getElementById('activeSessions').textContent = Math.floor(Math.random() * 10) + 1;
    
    // Render login status chart
    renderLoginStatusChart(loginHistory);
    
    // Render fraud alert chart
    renderFraudAlertChart(fraudAlerts);
    
    // Render recent login activity table
    renderRecentLoginTable(loginHistory);
    
    // Render recent fraud alerts table
    renderRecentAlertTable(fraudAlerts);
}

// Render login status chart
function renderLoginStatusChart(loginHistory) {
    const chartContainer = document.getElementById('loginStatusChart');
    const successCount = loginHistory.filter(l => l.status === 'Success').length;
    const failedCount = loginHistory.filter(l => l.status === 'Failed').length;
    
    const maxHeight = 200;
    const maxValue = Math.max(successCount, failedCount, 1);
    
    const successHeight = (successCount / maxValue) * maxHeight;
    const failedHeight = (failedCount / maxValue) * maxHeight;
    
    chartContainer.innerHTML = `
        <div class="bar-container">
            <div class="bar" style="height: ${successHeight}px;" data-value="${successCount}"></div>
            <div class="bar-label">Success</div>
        </div>
        <div class="bar-container">
            <div class="bar" style="height: ${failedHeight}px; background-color: #dc3545;" data-value="${failedCount}"></div>
            <div class="bar-label">Failed</div>
        </div>
    `;
}

// Render fraud alert chart
function renderFraudAlertChart(fraudAlerts) {
    const chartContainer = document.getElementById('fraudAlertChart');
    const highRisk = fraudAlerts.filter(a => a.riskLevel === 'High').length;
    const mediumRisk = fraudAlerts.filter(a => a.riskLevel === 'Medium').length;
    const lowRisk = fraudAlerts.filter(a => a.riskLevel === 'Low').length;
    
    const maxHeight = 200;
    const maxValue = Math.max(highRisk, mediumRisk, lowRisk, 1);
    
    const highHeight = (highRisk / maxValue) * maxHeight;
    const mediumHeight = (mediumRisk / maxValue) * maxHeight;
    const lowHeight = (lowRisk / maxValue) * maxHeight;
    
    chartContainer.innerHTML = `
        <div class="bar-container">
            <div class="bar" style="height: ${highHeight}px; background-color: #dc3545;" data-value="${highRisk}"></div>
            <div class="bar-label">High</div>
        </div>
        <div class="bar-container">
            <div class="bar" style="height: ${mediumHeight}px; background-color: #ffc107;" data-value="${mediumRisk}"></div>
            <div class="bar-label">Medium</div>
        </div>
        <div class="bar-container">
            <div class="bar" style="height: ${lowHeight}px; background-color: #28a745;" data-value="${lowRisk}"></div>
            <div class="bar-label">Low</div>
        </div>
    `;
}

    

// Render recent fraud alerts table
function renderRecentAlertTable(fraudAlerts) {
    const tableBody = document.getElementById('recentAlertTable');
    const recentAlerts = fraudAlerts.slice(0, 5);
    
    tableBody.innerHTML = recentAlerts.map(alert => {
        const riskClass = alert.riskLevel === 'High' ? 'badge-danger' : 
                         alert.riskLevel === 'Medium' ? 'badge-warning' : 'badge-success';
        const statusClass = alert.status === 'Pending' ? 'badge-warning' : 'badge-success';
        
        return `
            <tr>
                <td>${alert.username}</td>
                <td>${alert.alertType}</td>
                <td><span class="badge ${riskClass}">${alert.riskLevel}</span></td>
                <td>${alert.date}</td>
                <td><span class="badge ${statusClass}">${alert.status}</span></td>
            </tr>
        `;
    }).join('');
}
