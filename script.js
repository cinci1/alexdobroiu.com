// Dashboard JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeNavigation();
    initializeSidebar();
    initializeCharts();
    initializeSearch();
    initializeNotifications();
    
    // Load initial data
    loadDashboardData();
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.querySelector('.page-title');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.parentElement.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const targetSection = this.getAttribute('data-section');
            const section = document.getElementById(targetSection + '-section');
            if (section) {
                section.classList.add('active');
            }
            
            // Update page title
            const sectionName = this.querySelector('span').textContent;
            pageTitle.textContent = sectionName === 'Dashboard' ? 'Dashboard Overview' : sectionName;
        });
    });
}

// Sidebar toggle functionality
function initializeSidebar() {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

// Initialize charts (placeholder for Chart.js integration)
function initializeCharts() {
    // This would integrate with Chart.js or similar library
    const chartContainer = document.getElementById('projectChart');
    if (chartContainer) {
        // Placeholder chart content
        chartContainer.innerHTML = `
            <div style="text-align: center; color: #64748b;">
                <i class="fas fa-chart-line" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                <p>Project Timeline Chart</p>
                <small>Chart.js integration ready</small>
            </div>
        `;
    }
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            // Implement search logic here
            console.log('Searching for:', query);
        });
    }
}

// Notifications
function initializeNotifications() {
    const notificationIcon = document.querySelector('.notifications');
    
    if (notificationIcon) {
        notificationIcon.addEventListener('click', function() {
            // Show notifications dropdown
            showNotifications();
        });
    }
}

function showNotifications() {
    // Create notifications dropdown
    const notifications = [
        { id: 1, message: 'Equipment maintenance due for Excavator EX-001', type: 'warning', time: '2 hours ago' },
        { id: 2, message: 'New safety incident reported at Downtown Office Complex', type: 'alert', time: '4 hours ago' },
        { id: 3, message: 'Project milestone completed: Riverside Apartments foundation', type: 'success', time: '1 day ago' }
    ];
    
    // This would show a dropdown with notifications
    console.log('Notifications:', notifications);
}

// Load dashboard data
function loadDashboardData() {
    // Simulate loading data
    updateKPICards();
    loadRecentProjects();
    loadEquipmentStatus();
}

function updateKPICards() {
    // Simulate real-time KPI updates
    const kpiData = {
        activeProjects: { value: 12, change: '+2 this month', trend: 'positive' },
        totalRevenue: { value: '$2.4M', change: '+15% vs last quarter', trend: 'positive' },
        activeWorkers: { value: 84, change: 'No change', trend: 'neutral' },
        safetyIncidents: { value: 2, change: '+1 this week', trend: 'negative' }
    };
    
    // Update KPI values with animation
    animateKPIValues(kpiData);
}

function animateKPIValues(data) {
    // Add smooth number animation
    const kpiValues = document.querySelectorAll('.kpi-value');
    kpiValues.forEach((element, index) => {
        const finalValue = Object.values(data)[index].value;
        if (typeof finalValue === 'string' && finalValue.includes('$')) {
            // Handle currency values
            element.textContent = finalValue;
        } else {
            // Handle numeric values
            const numericValue = parseInt(finalValue);
            animateNumber(element, 0, numericValue, 1000);
        }
    });
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function loadRecentProjects() {
    // Simulate loading recent projects data
    const projects = [
        {
            name: 'Downtown Office Complex',
            type: 'Commercial Building',
            status: 'in-progress',
            progress: 68,
            budget: '$850K'
        },
        {
            name: 'Riverside Apartments',
            type: 'Residential Complex',
            status: 'planning',
            progress: 15,
            budget: '$1.2M'
        },
        {
            name: 'Highway Bridge Repair',
            type: 'Infrastructure',
            status: 'completed',
            progress: 100,
            budget: '$450K'
        }
    ];
    
    // Update project table if needed
    console.log('Loaded projects:', projects);
}

function loadEquipmentStatus() {
    // Simulate loading equipment data
    const equipment = {
        excavators: { available: 5, inUse: 3, maintenance: 1 },
        dumpTrucks: { available: 8, inUse: 6, maintenance: 0 },
        powerTools: { available: 24, inUse: 18, maintenance: 2 }
    };
    
    console.log('Equipment status:', equipment);
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

function calculateProgress(current, total) {
    return Math.round((current / total) * 100);
}

// Project management functions
function addNewProject() {
    // Show modal or form for adding new project
    console.log('Add new project');
}

function updateProject(projectId) {
    // Show form for updating project
    console.log('Update project:', projectId);
}

function viewProjectDetails(projectId) {
    // Navigate to project details view
    console.log('View project details:', projectId);
}

// Equipment management functions
function addNewEquipment() {
    // Show modal or form for adding new equipment
    console.log('Add new equipment');
}

function scheduleMaintenanceForEquipment(equipmentId) {
    // Schedule maintenance for equipment
    console.log('Schedule maintenance for:', equipmentId);
}

function updateEquipmentStatus(equipmentId, status) {
    // Update equipment status
    console.log('Update equipment status:', equipmentId, status);
}

// Safety management functions
function reportSafetyIncident() {
    // Show form for reporting safety incident
    console.log('Report safety incident');
}

// Financial functions
function addNewTransaction() {
    // Show form for adding financial transaction
    console.log('Add new transaction');
}

function generateReport(reportType) {
    // Generate and download report
    console.log('Generate report:', reportType);
}

// Real-time updates (would integrate with WebSocket or polling)
function startRealTimeUpdates() {
    setInterval(() => {
        // Update dashboard data every 30 seconds
        loadDashboardData();
    }, 30000);
}

// Initialize real-time updates
// startRealTimeUpdates();

// Export functions for use in other modules
window.ConstructionDashboard = {
    addNewProject,
    updateProject,
    viewProjectDetails,
    addNewEquipment,
    scheduleMaintenanceForEquipment,
    updateEquipmentStatus,
    reportSafetyIncident,
    addNewTransaction,
    generateReport
};