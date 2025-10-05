// Car inventory data - will be loaded from API
let carInventory = [];

// API Configuration
const API_BASE_URL = window.location.origin + '/api';

// Load cars from API
async function loadCars() {
    try {
        const response = await fetch(`${API_BASE_URL}/cars`);
        if (!response.ok) {
            throw new Error('Failed to load cars');
        }
        carInventory = await response.json();
        displayCars(carInventory);
    } catch (error) {
        console.error('Error loading cars from API:', error);
        // Fallback to sample data if API fails
        console.log('Using fallback car data...');
        carInventory = getFallbackCars();
        displayCars(carInventory);
    }
}

// Fallback car data when API is not available
function getFallbackCars() {
    return [
        {
            id: 1,
            brand: "Toyota",
            model: "Corolla Cross",
            year: 2023,
            type: "SUV",
            price: 8500000,
            mileage: "15,000 km",
            fuel: "Hybrid",
            transmission: "CVT",
            features: ["Air Conditioning", "Bluetooth", "Backup Camera", "Cruise Control"],
            image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            brandColor: "#1e3c72"
        },
        {
            id: 2,
            brand: "Honda",
            model: "Civic",
            year: 2022,
            type: "Sedan",
            price: 7200000,
            mileage: "25,000 km",
            fuel: "Petrol",
            transmission: "Manual",
            features: ["Air Conditioning", "Bluetooth", "USB Ports", "Keyless Entry"],
            image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            brandColor: "#667eea"
        },
        {
            id: 3,
            brand: "Nissan",
            model: "X-Trail",
            year: 2023,
            type: "SUV",
            price: 9500000,
            mileage: "8,000 km",
            fuel: "Petrol",
            transmission: "CVT",
            features: ["Air Conditioning", "Bluetooth", "Backup Camera", "Sunroof", "Leather Seats"],
            image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
            brandColor: "#ff6b35"
        },
        {
            id: 4,
            brand: "Mitsubishi",
            model: "Outlander",
            year: 2022,
            type: "SUV",
            price: 8800000,
            mileage: "18,000 km",
            fuel: "Petrol",
            transmission: "CVT",
            features: ["Air Conditioning", "Bluetooth", "Backup Camera", "All-Wheel Drive"],
            image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
            brandColor: "#2c3e50"
        },
        {
            id: 5,
            brand: "Suzuki",
            model: "Swift",
            year: 2023,
            type: "Hatchback",
            price: 4200000,
            mileage: "12,000 km",
            fuel: "Petrol",
            transmission: "Manual",
            features: ["Air Conditioning", "Bluetooth", "USB Ports"],
            image: "https://images.unsplash.com/photo-1583267746897-f3fe46a83a8e?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
            brandColor: "#e74c3c"
        },
        {
            id: 6,
            brand: "Toyota",
            model: "Prius",
            year: 2022,
            type: "Sedan",
            price: 6800000,
            mileage: "20,000 km",
            fuel: "Hybrid",
            transmission: "CVT",
            features: ["Air Conditioning", "Bluetooth", "Backup Camera", "Cruise Control", "Eco Mode"],
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            fallbackImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop&crop=center&auto=format&q=80",
            color: "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)",
            brandColor: "#27ae60"
        }
    ];
}

// DOM Elements
const carsGrid = document.getElementById('cars-grid');
const brandFilter = document.getElementById('brand-filter');
const priceFilter = document.getElementById('price-filter');
const typeFilter = document.getElementById('type-filter');
const contactForm = document.getElementById('contact-form');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadCars(); // Load cars from API
    setupEventListeners();
    setupMobileMenu();
    setupSmoothScrolling();
});

// Display cars in the grid
function displayCars(cars) {
    carsGrid.innerHTML = '';
    
    if (cars.length === 0) {
        carsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #64748b;">No cars found matching your criteria.</div>';
        return;
    }
    
    cars.forEach(car => {
        const carCard = createCarCard(car);
        carsGrid.appendChild(carCard);
    });
}

// Enhanced image loading with better error handling
function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    
    const formattedPrice = formatPrice(car.price);
    
    card.innerHTML = `
        <div class="car-image" style="background: ${car.color};">
            <img src="${car.image}" 
                 alt="${car.year} ${car.brand} ${car.model}" 
                 class="car-photo"
                 loading="lazy"
                 onload="this.style.opacity='1'"
                 onerror="this.src='${car.fallbackImage}'; this.onerror=function(){this.style.display='none'; this.nextElementSibling.style.display='flex';};">
            <div class="car-fallback" style="display:none; width:100%; height:100%; align-items:center; justify-content:center; background:linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border-radius:15px 15px 0 0;">
                <span style="font-size:3rem; opacity:0.5;">🚗</span>
            </div>
            <div class="car-brand-badge">${car.brand}</div>
            <div class="car-type-badge">${car.type}</div>
            <div class="car-model-text">${car.model}</div>
        </div>
        <div class="car-info">
            <h3 class="car-title">${car.year} ${car.brand} ${car.model}</h3>
            <div class="car-specs">
                <div><i class="fas fa-tachometer-alt"></i> ${car.mileage}</div>
                <div><i class="fas fa-gas-pump"></i> ${car.fuel}</div>
                <div><i class="fas fa-cog"></i> ${car.transmission}</div>
            </div>
            <div class="car-price">${formattedPrice}</div>
            <div class="car-features">
                ${car.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <div class="car-actions">
                <button class="btn btn-primary btn-small" onclick="showCarDetails(${car.id})">View Details</button>
                <button class="btn btn-secondary btn-small" onclick="contactAboutCar(${car.id})">Contact</button>
            </div>
        </div>
    `;
    
    return card;
}

// Format price in Sri Lankan Rupees
function formatPrice(price) {
    return new Intl.NumberFormat('en-LK', {
        style: 'currency',
        currency: 'LKR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Filter cars based on selected criteria
function filterCars() {
    const selectedBrand = brandFilter.value;
    const selectedPrice = priceFilter.value;
    const selectedType = typeFilter.value;
    
    let filteredCars = carInventory.filter(car => {
        const brandMatch = !selectedBrand || car.brand === selectedBrand;
        const typeMatch = !selectedType || car.type === selectedType;
        
        let priceMatch = true;
        if (selectedPrice) {
            const [min, max] = selectedPrice.split('-').map(p => p.replace('+', ''));
            if (max) {
                priceMatch = car.price >= parseInt(min) && car.price <= parseInt(max);
            } else {
                priceMatch = car.price >= parseInt(min);
            }
        }
        
        return brandMatch && typeMatch && priceMatch;
    });
    
    displayCars(filteredCars);
}

// Setup event listeners
function setupEventListeners() {
    brandFilter.addEventListener('change', filterCars);
    priceFilter.addEventListener('change', filterCars);
    typeFilter.addEventListener('change', filterCars);
    
    contactForm.addEventListener('submit', handleContactForm);
    
    // Modal event listeners
    const modal = document.getElementById('car-modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCarModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeCarModal();
        }
    });
}

// Setup mobile menu
function setupMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Try to submit to API first, fallback to local handling
    fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.message) {
            showMessage('Thank you for your message! We will get back to you soon.', 'success');
            contactForm.reset();
        } else if (result.errors) {
            showMessage('Please check your input and try again.', 'error');
        }
    })
    .catch(error => {
        console.error('API contact form error:', error);
        // Fallback to local handling
        console.log('Using local contact form handling...');
        setTimeout(() => {
            showMessage('Thank you for your message! We will get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    })
    .finally(() => {
        if (submitBtn.disabled) {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Show message to user
function showMessage(text, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    contactForm.insertBefore(message, contactForm.firstChild);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 5000);
}

// Show car details in stylish modal
function showCarDetails(carId) {
    const car = carInventory.find(c => c.id === carId);
    if (!car) return;
    
    // Populate modal with car data
    document.getElementById('modal-title').textContent = `${car.year} ${car.brand} ${car.model}`;
    document.getElementById('modal-car-image').src = car.image;
    document.getElementById('modal-car-image').alt = `${car.year} ${car.brand} ${car.model}`;
    document.getElementById('modal-brand-badge').textContent = car.brand;
    document.getElementById('modal-type-badge').textContent = car.type;
    document.getElementById('modal-price').textContent = formatPrice(car.price);
    document.getElementById('modal-year-model').textContent = `${car.year} ${car.brand} ${car.model}`;
    document.getElementById('modal-mileage').textContent = car.mileage;
    document.getElementById('modal-fuel').textContent = car.fuel;
    document.getElementById('modal-transmission').textContent = car.transmission;
    document.getElementById('modal-type').textContent = car.type;
    
    // Populate features
    const featuresContainer = document.getElementById('modal-features');
    featuresContainer.innerHTML = '';
    car.features.forEach(feature => {
        const featureTag = document.createElement('span');
        featureTag.className = 'feature-tag';
        featureTag.textContent = feature;
        featuresContainer.appendChild(featureTag);
    });
    
    // Store current car ID for contact functions
    window.currentCarId = carId;
    
    // Show modal
    const modal = document.getElementById('car-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close car modal
function closeCarModal() {
    const modal = document.getElementById('car-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Contact about specific car
function contactAboutCar(carId) {
    const car = carInventory.find(c => c.id === carId);
    if (!car) return;
    
    const message = `Hi, I'm interested in the ${car.year} ${car.brand} ${car.model} (${formatPrice(car.price)}). Please contact me with more information.`;
    
    // Pre-fill the contact form
    document.getElementById('message').value = message;
    document.getElementById('interest').value = 'buying';
    
    // Scroll to contact form
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Contact about car from modal
function contactAboutCarFromModal() {
    closeCarModal();
    contactAboutCar(window.currentCarId);
}

// Schedule test drive
function scheduleTestDrive() {
    const car = carInventory.find(c => c.id === window.currentCarId);
    if (!car) return;
    
    const message = `Hi, I would like to schedule a test drive for the ${car.year} ${car.brand} ${car.model} (${formatPrice(car.price)}). Please let me know available times.`;
    
    // Pre-fill the contact form
    document.getElementById('message').value = message;
    document.getElementById('interest').value = 'test-drive';
    
    // Close modal and scroll to contact form
    closeCarModal();
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Submit test drive request
async function submitTestDriveRequest(carId, name, email, phone, preferredDate, preferredTime, message) {
    try {
        const response = await fetch(`${API_BASE_URL}/test-drive`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                carId,
                name,
                email,
                phone,
                preferredDate,
                preferredTime,
                message
            })
        });
        
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Test drive request error:', error);
        throw error;
    }
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .car-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Utility function to validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Utility function to validate phone number (Sri Lankan format)
function validatePhone(phone) {
    const re = /^(\+94|0)[0-9]{9}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Enhanced form validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name');
    }
    
    if (!data.email || !validateEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (data.phone && !validatePhone(data.phone)) {
        errors.push('Please enter a valid Sri Lankan phone number');
    }
    
    return errors;
}

// Search functionality (bonus feature)
function searchCars(query) {
    if (!query || query.trim().length < 2) {
        displayCars(carInventory);
        return;
    }
    
    const searchTerm = query.toLowerCase();
    const filteredCars = carInventory.filter(car => {
        return car.brand.toLowerCase().includes(searchTerm) ||
               car.model.toLowerCase().includes(searchTerm) ||
               car.type.toLowerCase().includes(searchTerm) ||
               car.features.some(feature => feature.toLowerCase().includes(searchTerm));
    });
    
    displayCars(filteredCars);
}

// Add search input (optional enhancement)
function addSearchFunctionality() {
    const inventorySection = document.querySelector('.inventory .container');
    const searchInput = document.createElement('div');
    searchInput.className = 'search-section';
    searchInput.innerHTML = `
        <div class="search-group">
            <label for="search-input">Search:</label>
            <input type="text" id="search-input" placeholder="Search by brand, model, or features...">
        </div>
    `;
    
    inventorySection.insertBefore(searchInput, inventorySection.querySelector('.filter-section'));
    
    const searchField = document.getElementById('search-input');
    searchField.addEventListener('input', (e) => {
        searchCars(e.target.value);
    });
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', addSearchFunctionality);
