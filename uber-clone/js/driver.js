// Driver dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeDriverDashboard();
    loadDriverStats();
    loadRecentRides();
});

let driverStatus = 'offline';
let currentRideRequest = null;
let activeRide = null;
let requestTimeout = null;
let onlineStartTime = null;

function initializeDriverDashboard() {
    // Get current driver info
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Load driver-specific data
    loadDriverProfile();
    
    // Set up status toggle
    const statusToggle = document.getElementById('statusToggle');
    statusToggle.checked = false; // Start offline
    
    // Start polling for ride requests when online
    setInterval(() => {
        if (driverStatus === 'online' && !currentRideRequest && !activeRide) {
            checkForRideRequests();
        }
    }, 5000); // Check every 5 seconds
}

function loadDriverProfile() {
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Find current driver in the drivers list
    let currentDriver = drivers.find(d => d.email === currentUser.email);
    
    // If driver not found, create profile
    if (!currentDriver) {
        currentDriver = {
            id: 'driver_' + Date.now(),
            name: currentUser.name || 'Driver',
            email: currentUser.email,
            phone: currentUser.phone || '+1-555-0100',
            rating: 5.0,
            carModel: 'Toyota Camry',
            carYear: '2020',
            licensePlate: 'NEW-' + Math.random().toString(36).substr(2, 3).toUpperCase(),
            location: { lat: 37.7749, lng: -122.4194 },
            status: 'offline',
            completedRides: 0,
            totalEarnings: 0,
            todayEarnings: 0,
            todayRides: 0
        };
        
        drivers.push(currentDriver);
        localStorage.setItem('availableDrivers', JSON.stringify(drivers));
    }
    
    // Update UI with driver info
    updateDriverStats(currentDriver);
}

function loadDriverStats() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const currentDriver = drivers.find(d => d.email === currentUser.email);
    
    if (currentDriver) {
        document.getElementById('todayEarnings').textContent = formatCurrency(currentDriver.todayEarnings || 0);
        document.getElementById('todayRides').textContent = currentDriver.todayRides || 0;
        document.getElementById('driverRating').textContent = (currentDriver.rating || 5.0).toFixed(1);
    }
    
    // Update online hours
    updateOnlineHours();
}

function updateDriverStats(driver) {
    document.getElementById('todayEarnings').textContent = formatCurrency(driver.todayEarnings || 0);
    document.getElementById('todayRides').textContent = driver.todayRides || 0;
    document.getElementById('driverRating').textContent = (driver.rating || 5.0).toFixed(1);
}

function toggleDriverStatus() {
    const toggle = document.getElementById('statusToggle');
    const statusText = document.getElementById('statusText');
    
    if (toggle.checked) {
        goOnline();
    } else {
        goOffline();
    }
}

function goOnline() {
    driverStatus = 'online';
    onlineStartTime = new Date();
    
    // Update UI
    const statusText = document.getElementById('statusText');
    statusText.textContent = 'ONLINE';
    statusText.className = 'status-online';
    
    // Update driver status in storage
    updateDriverInStorage({ status: 'available' });
    
    showNotification('You are now online and ready to receive rides!', 'success');
    
    // Start checking for ride requests
    setTimeout(checkForRideRequests, 2000);
}

function goOffline() {
    driverStatus = 'offline';
    onlineStartTime = null;
    
    // Update UI
    const statusText = document.getElementById('statusText');
    statusText.textContent = 'OFFLINE';
    statusText.className = 'status-offline';
    
    // Update driver status in storage
    updateDriverInStorage({ status: 'offline' });
    
    // Clear any pending ride requests
    if (currentRideRequest) {
        declineRide();
    }
    
    document.getElementById('onlineHours').textContent = '0h';
    showNotification('You are now offline', 'info');
}

function updateOnlineHours() {
    if (onlineStartTime && driverStatus === 'online') {
        const now = new Date();
        const diffMs = now - onlineStartTime;
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('onlineHours').textContent = `${hours}h ${minutes}m`;
    }
}

function updateDriverInStorage(updates) {
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const driverIndex = drivers.findIndex(d => d.email === currentUser.email);
    
    if (driverIndex !== -1) {
        Object.assign(drivers[driverIndex], updates);
        localStorage.setItem('availableDrivers', JSON.stringify(drivers));
    }
}

function checkForRideRequests() {
    // Simulate receiving a ride request
    if (Math.random() < 0.15) { // 15% chance every 5 seconds
        generateRideRequest();
    }
}

function generateRideRequest() {
    const locations = JSON.parse(localStorage.getItem('popularLocations') || '[]');
    const rideTypes = JSON.parse(localStorage.getItem('rideTypes') || '[]');
    
    // Create a simulated ride request
    currentRideRequest = {
        id: generateRideId(),
        passengerName: generateRandomName(),
        passengerRating: (4.0 + Math.random() * 1.0).toFixed(1),
        pickupLocation: locations[Math.floor(Math.random() * locations.length)],
        destination: locations[Math.floor(Math.random() * locations.length)],
        distance: (2 + Math.random() * 12).toFixed(1),
        estimatedFare: 8 + Math.random() * 25,
        pickupDistance: Math.floor(2 + Math.random() * 10),
        rideType: rideTypes[Math.floor(Math.random() * rideTypes.length)].id
    };
    
    showRideRequest();
}

function generateRandomName() {
    const names = ['Alex Johnson', 'Sarah Williams', 'Mike Brown', 'Emily Davis', 'Chris Wilson', 'Jessica Garcia', 'David Miller', 'Ashley Martinez', 'Ryan Taylor', 'Amanda Anderson'];
    return names[Math.floor(Math.random() * names.length)];
}

function showRideRequest() {
    const requestDiv = document.getElementById('rideRequest');
    
    // Update request details
    document.getElementById('passengerName').textContent = currentRideRequest.passengerName;
    document.getElementById('passengerRating').textContent = currentRideRequest.passengerRating;
    document.getElementById('requestPickup').textContent = currentRideRequest.pickupLocation;
    document.getElementById('requestDestination').textContent = currentRideRequest.destination;
    document.getElementById('requestDistance').textContent = `${currentRideRequest.distance} miles`;
    document.getElementById('requestFare').textContent = formatCurrency(currentRideRequest.estimatedFare);
    document.getElementById('pickupDistance').textContent = `${currentRideRequest.pickupDistance} mins`;
    
    requestDiv.style.display = 'block';
    
    // Start 30-second countdown timer
    let timeLeft = 30;
    const timerElement = document.getElementById('requestTimer');
    
    requestTimeout = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(requestTimeout);
            declineRide(); // Auto-decline if no response
        }
    }, 1000);
    
    // Play notification sound (simulated)
    showNotification('New ride request received!', 'info');
}

function acceptRide() {
    if (!currentRideRequest) return;
    
    clearInterval(requestTimeout);
    
    // Hide ride request
    document.getElementById('rideRequest').style.display = 'none';
    
    // Start active ride
    activeRide = {
        ...currentRideRequest,
        status: 'en_route_to_pickup',
        acceptedTime: new Date().toISOString()
    };
    
    // Update driver status
    updateDriverInStorage({ status: 'busy' });
    
    showActiveRide();
    showNotification('Ride accepted! Navigate to pickup location.', 'success');
}

function declineRide() {
    if (requestTimeout) {
        clearInterval(requestTimeout);
    }
    
    document.getElementById('rideRequest').style.display = 'none';
    currentRideRequest = null;
    
    showNotification('Ride request declined', 'info');
}

function showActiveRide() {
    const activeRideDiv = document.getElementById('activeRide');
    
    // Update active ride details
    document.getElementById('activePassengerName').textContent = activeRide.passengerName;
    document.getElementById('activePassengerRating').textContent = activeRide.passengerRating;
    document.getElementById('currentDestination').textContent = activeRide.pickupLocation;
    document.getElementById('currentAddress').textContent = 'Navigate to pickup location';
    document.getElementById('currentETA').textContent = `${activeRide.pickupDistance} mins`;
    
    activeRideDiv.style.display = 'block';
    
    // Set initial button state
    updateRideActionButton();
}

let rideStep = 0;
const rideSteps = [
    { status: 'en_route_to_pickup', title: 'En Route to Pickup', button: 'Arrived at Pickup' },
    { status: 'arrived_pickup', title: 'Arrived at Pickup', button: 'Confirm Pickup' },
    { status: 'passenger_pickup', title: 'Passenger Picked Up', button: 'Start Trip' },
    { status: 'trip_started', title: 'Trip in Progress', button: 'Complete Trip' },
    { status: 'completed', title: 'Trip Completed', button: 'Finish' }
];

function handleRideAction() {
    if (rideStep < rideSteps.length - 1) {
        rideStep++;
        
        const currentStep = rideSteps[rideStep];
        activeRide.status = currentStep.status;
        
        // Update UI
        document.getElementById('rideStatusTitle').textContent = currentStep.title;
        updateRideActionButton();
        updateProgressSteps();
        
        // Handle specific step actions
        switch(currentStep.status) {
            case 'arrived_pickup':
                document.getElementById('currentAddress').textContent = 'Waiting for passenger';
                showNotification('You have arrived at pickup location', 'success');
                break;
            case 'passenger_pickup':
                document.getElementById('currentDestination').textContent = activeRide.destination;
                document.getElementById('currentAddress').textContent = 'Navigate to destination';
                document.getElementById('currentETA').textContent = `${Math.floor(activeRide.distance * 2)} mins`;
                showNotification('Passenger picked up. Navigate to destination.', 'success');
                break;
            case 'trip_started':
                showNotification('Trip started', 'success');
                break;
            case 'completed':
                completeRide();
                break;
        }
    }
}

function updateRideActionButton() {
    const button = document.getElementById('rideActionBtn');
    const currentStep = rideSteps[rideStep];
    button.textContent = currentStep.button;
}

function updateProgressSteps() {
    const steps = document.querySelectorAll('.progress-steps .step');
    steps.forEach((step, index) => {
        if (index <= rideStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function completeRide() {
    // Calculate final fare
    const finalFare = activeRide.estimatedFare * (0.9 + Math.random() * 0.2); // ±10% variation
    
    // Update driver statistics
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const driverIndex = drivers.findIndex(d => d.email === currentUser.email);
    
    if (driverIndex !== -1) {
        drivers[driverIndex].completedRides++;
        drivers[driverIndex].todayRides++;
        drivers[driverIndex].todayEarnings += finalFare;
        drivers[driverIndex].totalEarnings += finalFare;
        drivers[driverIndex].status = 'available'; // Back to available
        
        localStorage.setItem('availableDrivers', JSON.stringify(drivers));
    }
    
    // Save ride to history
    saveRideToDriverHistory({
        ...activeRide,
        finalFare: finalFare,
        completedTime: new Date().toISOString(),
        driverEarnings: finalFare * 0.8 // Driver gets 80%
    });
    
    // Update stats display
    loadDriverStats();
    
    // Reset ride state
    document.getElementById('activeRide').style.display = 'none';
    activeRide = null;
    currentRideRequest = null;
    rideStep = 0;
    
    showNotification(`Ride completed! You earned ${formatCurrency(finalFare * 0.8)}`, 'success');
    
    // Reload recent rides
    loadRecentRides();
}

function contactPassenger() {
    if (activeRide) {
        showNotification(`Calling ${activeRide.passengerName}...`, 'info');
    }
}

function messagePassenger() {
    if (activeRide) {
        showNotification('Message sent to passenger', 'success');
    }
}

function saveRideToDriverHistory(ride) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const driverId = currentUser.email;
    const rides = JSON.parse(localStorage.getItem('driverRideHistory_' + driverId) || '[]');
    
    rides.unshift(ride);
    
    // Keep only last 50 rides
    if (rides.length > 50) {
        rides.splice(50);
    }
    
    localStorage.setItem('driverRideHistory_' + driverId, JSON.stringify(rides));
}

function loadRecentRides() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const driverId = currentUser.email;
    const rides = JSON.parse(localStorage.getItem('driverRideHistory_' + driverId) || '[]');
    const recentRides = rides.slice(0, 3);
    
    const container = document.getElementById('recentRides');
    if (recentRides.length === 0) {
        container.innerHTML = '<p>No recent rides</p>';
        return;
    }
    
    container.innerHTML = recentRides.map(ride => `
        <div class="ride-item">
            <div class="ride-info">
                <div class="ride-route">${ride.pickupLocation} → ${ride.destination}</div>
                <div class="ride-date">${formatDateTime(ride.completedTime)}</div>
            </div>
            <div class="ride-fare">${formatCurrency(ride.driverEarnings || ride.finalFare * 0.8)}</div>
        </div>
    `).join('');
}

// Update online hours every minute
setInterval(updateOnlineHours, 60000);

function logout() {
    // Go offline first
    if (driverStatus === 'online') {
        goOffline();
    }
    
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1000);
}
