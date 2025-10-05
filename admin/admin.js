// Admin Panel JavaScript
let authToken = localStorage.getItem('authToken');
let currentSection = 'dashboard';
let cars = [];
let messages = [];
let testDrives = [];
let features = [];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    if (authToken) {
        showAdminPanel();
        loadDashboard();
    } else {
        showLoginForm();
    }
    
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Login form
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);
        });
    });
    
    // Car form
    document.getElementById('car-form').addEventListener('submit', handleCarSubmit);
    
    // Feature input
    document.getElementById('feature-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addFeature();
        }
    });
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    fetch('/api/admin/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.token) {
            authToken = data.token;
            localStorage.setItem('authToken', authToken);
            showAdminPanel();
            loadDashboard();
        } else {
            showAlert('login-alert', data.error || 'Login failed', 'error');
        }
    })
    .catch(error => {
        console.error('Login error:', error);
        showAlert('login-alert', 'Login failed. Please try again.', 'error');
    });
}

function logout() {
    authToken = null;
    localStorage.removeItem('authToken');
    showLoginForm();
}

function showLoginForm() {
    document.getElementById('login-container').classList.remove('hidden');
    document.getElementById('admin-panel').classList.add('hidden');
}

function showAdminPanel() {
    document.getElementById('login-container').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
}

// Navigation
function showSection(section) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.content-section').forEach(content => {
        content.classList.add('hidden');
    });
    document.getElementById(`${section}-section`).classList.remove('hidden');
    
    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        cars: 'Manage Cars',
        messages: 'Contact Messages',
        test-drives: 'Test Drive Requests'
    };
    document.getElementById('page-title').textContent = titles[section];
    
    currentSection = section;
    
    // Load section data
    switch(section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'cars':
            loadCars();
            break;
        case 'messages':
            loadMessages();
            break;
        case 'test-drives':
            loadTestDrives();
            break;
    }
}

// Dashboard
function loadDashboard() {
    Promise.all([
        fetch('/api/admin/cars', {
            headers: { 'Authorization': `Bearer ${authToken}` }
        }).then(res => res.json()),
        fetch('/api/admin/messages', {
            headers: { 'Authorization': `Bearer ${authToken}` }
        }).then(res => res.json()),
        fetch('/api/admin/test-drives', {
            headers: { 'Authorization': `Bearer ${authToken}` }
        }).then(res => res.json())
    ])
    .then(([carsData, messagesData, testDrivesData]) => {
        cars = carsData;
        messages = messagesData;
        testDrives = testDrivesData;
        
        document.getElementById('total-cars').textContent = cars.length;
        document.getElementById('new-messages').textContent = messages.filter(m => m.status === 'new').length;
        document.getElementById('test-drives').textContent = testDrives.filter(td => td.status === 'pending').length;
    })
    .catch(error => {
        console.error('Dashboard load error:', error);
    });
}

// Cars Management
function loadCars() {
    fetch('/api/admin/cars', {
        headers: { 'Authorization': `Bearer ${authToken}` }
    })
    .then(response => response.json())
    .then(data => {
        cars = data;
        renderCarsTable();
    })
    .catch(error => {
        console.error('Cars load error:', error);
    });
}

function renderCarsTable() {
    const tbody = document.getElementById('cars-table-body');
    tbody.innerHTML = '';
    
    cars.forEach(car => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${car.image}" alt="${car.brand} ${car.model}" style="width: 60px; height: 40px; object-fit: cover; border-radius: 5px;"></td>
            <td>${car.brand}</td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>LKR ${car.price.toLocaleString()}</td>
            <td><span class="status-badge status-${car.status}">${car.status}</span></td>
            <td>
                <button class="btn btn-secondary" onclick="editCar(${car.id})" style="padding: 0.5rem; margin-right: 0.5rem;">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="deleteCar(${car.id})" style="padding: 0.5rem;">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openCarModal(carId = null) {
    const modal = document.getElementById('car-modal');
    const form = document.getElementById('car-form');
    const title = document.getElementById('modal-title');
    
    form.reset();
    features = [];
    document.getElementById('features-container').innerHTML = '';
    
    if (carId) {
        const car = cars.find(c => c.id === carId);
        if (car) {
            title.textContent = 'Edit Car';
            document.getElementById('car-id').value = car.id;
            document.getElementById('brand').value = car.brand;
            document.getElementById('model').value = car.model;
            document.getElementById('year').value = car.year;
            document.getElementById('type').value = car.type;
            document.getElementById('price').value = car.price;
            document.getElementById('mileage').value = car.mileage;
            document.getElementById('fuel').value = car.fuel;
            document.getElementById('transmission').value = car.transmission;
            document.getElementById('image').value = car.image;
            document.getElementById('fallback_image').value = car.fallback_image;
            document.getElementById('color').value = car.color || '';
            document.getElementById('brand_color').value = car.brand_color || '#000000';
            document.getElementById('status').value = car.status;
            
            features = [...car.features];
            renderFeatures();
        }
    } else {
        title.textContent = 'Add New Car';
        document.getElementById('car-id').value = '';
    }
    
    modal.classList.add('active');
}

function closeCarModal() {
    document.getElementById('car-modal').classList.remove('active');
}

function editCar(carId) {
    openCarModal(carId);
}

function deleteCar(carId) {
    if (confirm('Are you sure you want to delete this car?')) {
        fetch(`/api/admin/cars/${carId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        })
        .then(response => response.json())
        .then(data => {
            if (data.message) {
                loadCars();
                showAlert('success', 'Car deleted successfully');
            }
        })
        .catch(error => {
            console.error('Delete error:', error);
            showAlert('error', 'Failed to delete car');
        });
    }
}

function handleCarSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const carData = {
        brand: formData.get('brand'),
        model: formData.get('model'),
        year: parseInt(formData.get('year')),
        type: formData.get('type'),
        price: parseInt(formData.get('price')),
        mileage: formData.get('mileage'),
        fuel: formData.get('fuel'),
        transmission: formData.get('transmission'),
        features: features,
        image: formData.get('image'),
        fallback_image: formData.get('fallback_image'),
        color: formData.get('color'),
        brand_color: formData.get('brand_color'),
        status: formData.get('status')
    };
    
    const carId = formData.get('id');
    const url = carId ? `/api/admin/cars/${carId}` : '/api/admin/cars';
    const method = carId ? 'PUT' : 'POST';
    
    fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(carData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.message) {
            closeCarModal();
            loadCars();
            showAlert('success', data.message);
        } else if (data.errors) {
            showAlert('error', data.errors.map(e => e.msg).join(', '));
        }
    })
    .catch(error => {
        console.error('Car save error:', error);
        showAlert('error', 'Failed to save car');
    });
}

// Features Management
function addFeature() {
    const input = document.getElementById('feature-input');
    const feature = input.value.trim();
    
    if (feature && !features.includes(feature)) {
        features.push(feature);
        renderFeatures();
        input.value = '';
    }
}

function removeFeature(feature) {
    features = features.filter(f => f !== feature);
    renderFeatures();
}

function renderFeatures() {
    const container = document.getElementById('features-container');
    container.innerHTML = '';
    
    features.forEach(feature => {
        const tag = document.createElement('div');
        tag.className = 'feature-tag';
        tag.innerHTML = `
            ${feature}
            <button type="button" class="remove-feature" onclick="removeFeature('${feature}')">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.appendChild(tag);
    });
}

// Messages Management
function loadMessages() {
    fetch('/api/admin/messages', {
        headers: { 'Authorization': `Bearer ${authToken}` }
    })
    .then(response => response.json())
    .then(data => {
        messages = data;
        renderMessagesTable();
    })
    .catch(error => {
        console.error('Messages load error:', error);
    });
}

function renderMessagesTable() {
    const tbody = document.getElementById('messages-table-body');
    tbody.innerHTML = '';
    
    messages.forEach(message => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${message.name}</td>
            <td>${message.email}</td>
            <td>${message.phone || 'N/A'}</td>
            <td>${message.interest}</td>
            <td>${message.brand ? `${message.year} ${message.brand} ${message.model}` : 'General'}</td>
            <td>${new Date(message.created_at).toLocaleDateString()}</td>
            <td><span class="status-badge status-${message.status}">${message.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Test Drives Management
function loadTestDrives() {
    fetch('/api/admin/test-drives', {
        headers: { 'Authorization': `Bearer ${authToken}` }
    })
    .then(response => response.json())
    .then(data => {
        testDrives = data;
        renderTestDrivesTable();
    })
    .catch(error => {
        console.error('Test drives load error:', error);
    });
}

function renderTestDrivesTable() {
    const tbody = document.getElementById('test-drives-table-body');
    tbody.innerHTML = '';
    
    testDrives.forEach(testDrive => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${testDrive.name}</td>
            <td>${testDrive.email}</td>
            <td>${testDrive.phone}</td>
            <td>${testDrive.brand ? `${testDrive.year} ${testDrive.brand} ${testDrive.model}` : 'N/A'}</td>
            <td>${testDrive.preferred_date || 'N/A'}</td>
            <td>${testDrive.preferred_time || 'N/A'}</td>
            <td><span class="status-badge status-${testDrive.status}">${testDrive.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Utility Functions
function showAlert(elementId, message, type = 'success') {
    const alertElement = document.getElementById(elementId);
    if (alertElement) {
        alertElement.textContent = message;
        alertElement.className = `alert alert-${type}`;
        alertElement.classList.remove('hidden');
        
        setTimeout(() => {
            alertElement.classList.add('hidden');
        }, 5000);
    }
}

// API Helper
function apiCall(url, options = {}) {
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
        }
    };
    
    return fetch(url, { ...defaultOptions, ...options })
        .then(response => {
            if (response.status === 401) {
                logout();
                throw new Error('Unauthorized');
            }
            return response.json();
        });
}
