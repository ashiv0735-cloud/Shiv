// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Initialize ride type selection in hero section
    const rideTypes = document.querySelectorAll('.ride-type');
    rideTypes.forEach(type => {
        type.addEventListener('click', function() {
            rideTypes.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Animate service cards on scroll
    const observeElements = document.querySelectorAll('.service-card, .stat');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    observeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Initialize demo data if not exists
    initializeDemoData();
});

// Initialize demo data for the application
function initializeDemoData() {
    // Demo drivers
    if (!localStorage.getItem('availableDrivers')) {
        const demoDrivers = [
            {
                id: 'driver1',
                name: 'John Smith',
                email: 'john.driver@ridenow.com',
                phone: '+1-555-0101',
                rating: 4.8,
                carModel: 'Toyota Camry',
                carYear: '2020',
                licensePlate: 'ABC-123',
                location: { lat: 37.7749, lng: -122.4194 },
                status: 'available',
                completedRides: 1250
            },
            {
                id: 'driver2',
                name: 'Sarah Johnson',
                email: 'sarah.driver@ridenow.com',
                phone: '+1-555-0102',
                rating: 4.9,
                carModel: 'Honda Accord',
                carYear: '2021',
                licensePlate: 'XYZ-789',
                location: { lat: 37.7849, lng: -122.4094 },
                status: 'available',
                completedRides: 890
            },
            {
                id: 'driver3',
                name: 'Mike Rodriguez',
                email: 'mike.driver@ridenow.com',
                phone: '+1-555-0103',
                rating: 4.7,
                carModel: 'Hyundai Elantra',
                carYear: '2019',
                licensePlate: 'DEF-456',
                location: { lat: 37.7649, lng: -122.4294 },
                status: 'busy',
                completedRides: 567
            }
        ];
        localStorage.setItem('availableDrivers', JSON.stringify(demoDrivers));
    }

    // Demo locations
    if (!localStorage.getItem('popularLocations')) {
        const locations = [
            'San Francisco Airport (SFO)',
            'Union Square',
            'Financial District',
            'Golden Gate Bridge',
            'Fisherman\'s Wharf',
            'Chinatown',
            'Mission District',
            'Castro District',
            'Pacific Heights',
            'Nob Hill'
        ];
        localStorage.setItem('popularLocations', JSON.stringify(locations));
    }

    // Demo ride types and pricing
    if (!localStorage.getItem('rideTypes')) {
        const rideTypes = [
            {
                id: 'economy',
                name: 'Economy',
                icon: 'fas fa-car',
                description: 'Affordable rides for everyday trips',
                baseRate: 2.50,
                perMileRate: 1.20,
                perMinuteRate: 0.25,
                minFare: 5.00
            },
            {
                id: 'premium',
                name: 'Premium',
                icon: 'fas fa-star',
                description: 'Higher-end vehicles with extra comfort',
                baseRate: 4.00,
                perMileRate: 2.00,
                perMinuteRate: 0.40,
                minFare: 8.00
            },
            {
                id: 'shared',
                name: 'Shared',
                icon: 'fas fa-users',
                description: 'Share your ride and split the cost',
                baseRate: 1.50,
                perMileRate: 0.80,
                perMinuteRate: 0.15,
                minFare: 3.00
            }
        ];
        localStorage.setItem('rideTypes', JSON.stringify(rideTypes));
    }
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

function generateRideId() {
    return 'RIDE-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula for calculating distance between two points
    const R = 3958.8; // Earth's radius in miles
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(value) {
    return value * Math.PI / 180;
}

function simulateAPIDelay() {
    return new Promise(resolve => {
        setTimeout(resolve, 1000 + Math.random() * 2000);
    });
}

// Global notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        opacity: 0;
        transform: translateX(300px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}
