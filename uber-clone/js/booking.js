// Booking functionality for riders
document.addEventListener('DOMContentLoaded', function() {
    initializeBookingForm();
    loadRecentRides();
    showAvailableDrivers();
});

let currentBooking = null;
let selectedRideType = null;
let fareEstimate = 0;

function initializeBookingForm() {
    const pickupInput = document.getElementById('pickupLocation');
    const destinationInput = document.getElementById('destination');
    const bookingForm = document.getElementById('bookingForm');
    
    // Load popular locations for autocomplete
    const locations = JSON.parse(localStorage.getItem('popularLocations') || '[]');
    
    // Setup autocomplete for pickup location
    setupAutocomplete(pickupInput, 'pickupSuggestions', locations);
    
    // Setup autocomplete for destination
    setupAutocomplete(destinationInput, 'destinationSuggestions', locations);
    
    // Load and display ride types
    loadRideTypes();
    
    // Setup form submission
    bookingForm.addEventListener('submit', handleBookingSubmission);
    
    // Setup input change listeners for fare estimation
    pickupInput.addEventListener('input', calculateFareEstimate);
    destinationInput.addEventListener('input', calculateFareEstimate);
}

function setupAutocomplete(input, suggestionsId, locations) {
    const suggestionsDiv = document.getElementById(suggestionsId);
    
    input.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length < 2) {
            suggestionsDiv.style.display = 'none';
            return;
        }
        
        const filtered = locations.filter(location => 
            location.toLowerCase().includes(query)
        );
        
        if (filtered.length > 0) {
            suggestionsDiv.innerHTML = filtered.map(location => 
                `<div class="suggestion-item" onclick="selectLocation('${suggestionsId}', '${location}')">${location}</div>`
            ).join('');
            suggestionsDiv.style.display = 'block';
        } else {
            suggestionsDiv.style.display = 'none';
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!input.contains(e.target) && !suggestionsDiv.contains(e.target)) {
            suggestionsDiv.style.display = 'none';
        }
    });
}

function selectLocation(suggestionsId, location) {
    const input = suggestionsId === 'pickupSuggestions' ? 
                  document.getElementById('pickupLocation') : 
                  document.getElementById('destination');
    
    input.value = location;
    document.getElementById(suggestionsId).style.display = 'none';
    calculateFareEstimate();
}

function loadRideTypes() {
    const rideTypes = JSON.parse(localStorage.getItem('rideTypes') || '[]');
    const rideTypesContainer = document.getElementById('rideTypes');
    
    rideTypesContainer.innerHTML = rideTypes.map(type => `
        <div class="ride-type-option" onclick="selectRideType('${type.id}')">
            <div class="ride-type-info">
                <i class="${type.icon} ride-type-icon"></i>
                <div class="ride-type-details">
                    <h4>${type.name}</h4>
                    <p>${type.description}</p>
                </div>
            </div>
            <div class="ride-type-price" id="price-${type.id}">
                ${formatCurrency(type.minFare)}+
            </div>
        </div>
    `).join('');
}

function selectRideType(typeId) {
    // Remove previous selection
    document.querySelectorAll('.ride-type-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    event.currentTarget.classList.add('selected');
    selectedRideType = typeId;
    
    // Enable booking button if both locations are filled
    updateBookingButton();
    calculateFareEstimate();
}

function calculateFareEstimate() {
    const pickup = document.getElementById('pickupLocation').value;
    const destination = document.getElementById('destination').value;
    
    if (!pickup || !destination || !selectedRideType) {
        document.getElementById('fareEstimate').style.display = 'none';
        return;
    }
    
    // Simulate distance and time calculation
    const distance = Math.random() * 15 + 2; // 2-17 miles
    const duration = Math.round(distance * 2 + Math.random() * 10); // Rough time estimate
    
    // Get selected ride type pricing
    const rideTypes = JSON.parse(localStorage.getItem('rideTypes') || '[]');
    const selectedType = rideTypes.find(type => type.id === selectedRideType);
    
    if (selectedType) {
        fareEstimate = Math.max(
            selectedType.minFare,
            selectedType.baseRate + (distance * selectedType.perMileRate) + (duration * selectedType.perMinuteRate)
        );
        
        // Update UI
        document.getElementById('tripDistance').textContent = distance.toFixed(1);
        document.getElementById('tripDuration').textContent = duration;
        document.getElementById('totalFare').textContent = formatCurrency(fareEstimate);
        document.getElementById('fareEstimate').style.display = 'block';
        
        // Update price in ride type selection
        document.getElementById(`price-${selectedRideType}`).textContent = formatCurrency(fareEstimate);
    }
    
    updateBookingButton();
}

function updateBookingButton() {
    const pickup = document.getElementById('pickupLocation').value;
    const destination = document.getElementById('destination').value;
    const bookBtn = document.getElementById('bookRideBtn');
    
    if (pickup && destination && selectedRideType) {
        bookBtn.disabled = false;
    } else {
        bookBtn.disabled = true;
    }
}

async function handleBookingSubmission(event) {
    event.preventDefault();
    
    const pickup = document.getElementById('pickupLocation').value;
    const destination = document.getElementById('destination').value;
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Create booking object
    currentBooking = {
        id: generateRideId(),
        riderId: currentUser.email,
        riderName: currentUser.name,
        pickupLocation: pickup,
        destination: destination,
        rideType: selectedRideType,
        fareEstimate: fareEstimate,
        status: 'searching',
        requestTime: new Date().toISOString(),
        distance: parseFloat(document.getElementById('tripDistance').textContent),
        estimatedDuration: parseInt(document.getElementById('tripDuration').textContent)
    };
    
    // Show ride status
    showRideStatus();
    
    // Simulate finding a driver
    await findDriver();
}

function showRideStatus() {
    document.getElementById('rideStatus').style.display = 'block';
    document.querySelector('.booking-form-card').style.display = 'none';
    
    // Scroll to ride status
    document.getElementById('rideStatus').scrollIntoView({ behavior: 'smooth' });
}

async function findDriver() {
    const statusTitle = document.getElementById('rideStatusTitle');
    
    statusTitle.textContent = 'Finding your driver...';
    
    // Simulate search delay
    await simulateAPIDelay();
    
    // Get available drivers
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const availableDrivers = drivers.filter(driver => driver.status === 'available');
    
    if (availableDrivers.length === 0) {
        statusTitle.textContent = 'No drivers available. Please try again later.';
        showNotification('No drivers available at the moment', 'error');
        return;
    }
    
    // Select a random available driver
    const selectedDriver = availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
    
    // Update booking with driver info
    currentBooking.driver = selectedDriver;
    currentBooking.status = 'driver_assigned';
    
    // Update driver status
    selectedDriver.status = 'busy';
    localStorage.setItem('availableDrivers', JSON.stringify(drivers));
    
    // Show driver info
    showDriverInfo(selectedDriver);
    
    // Start ride progression
    startRideProgression();
}

function showDriverInfo(driver) {
    const statusTitle = document.getElementById('rideStatusTitle');
    const driverInfo = document.getElementById('driverInfo');
    
    statusTitle.textContent = 'Driver Found!';
    
    document.getElementById('driverName').textContent = driver.name;
    document.getElementById('driverRating').textContent = driver.rating;
    document.getElementById('driverVehicle').textContent = `${driver.carYear} ${driver.carModel} • ${driver.licensePlate}`;
    
    driverInfo.style.display = 'flex';
    
    // Set initial ETAs
    const pickupETA = Math.floor(Math.random() * 10) + 3; // 3-12 minutes
    const destinationETA = pickupETA + currentBooking.estimatedDuration;
    
    document.getElementById('pickupETA').textContent = `${pickupETA} mins`;
    document.getElementById('destinationETA').textContent = `${destinationETA} mins`;
    
    showNotification(`${driver.name} is coming to pick you up!`, 'success');
}

async function startRideProgression() {
    const steps = ['Driver Assigned', 'En Route', 'Arrived', 'In Transit', 'Complete'];
    const progressFill = document.getElementById('tripProgress');
    const statusTitle = document.getElementById('rideStatusTitle');
    
    for (let i = 0; i < steps.length; i++) {
        // Update progress bar
        progressFill.style.width = `${((i + 1) / steps.length) * 100}%`;
        
        // Update active step
        document.querySelectorAll('.step').forEach((step, index) => {
            if (index <= i) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Update status text
        switch(i) {
            case 0:
                statusTitle.textContent = 'Driver assigned and heading your way';
                break;
            case 1:
                statusTitle.textContent = 'Driver is en route to pickup location';
                updateETA('pickup');
                break;
            case 2:
                statusTitle.textContent = 'Driver has arrived at pickup location';
                showNotification('Your driver has arrived!', 'success');
                break;
            case 3:
                statusTitle.textContent = 'Trip in progress';
                updateETA('destination');
                break;
            case 4:
                statusTitle.textContent = 'Trip completed';
                completeRide();
                return;
        }
        
        // Wait before next step (except for the last step)
        if (i < steps.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 2000));
        }
    }
}

function updateETA(type) {
    if (type === 'pickup') {
        let eta = parseInt(document.getElementById('pickupETA').textContent);
        const interval = setInterval(() => {
            eta--;
            if (eta <= 0) {
                clearInterval(interval);
                document.getElementById('pickupETA').textContent = 'Arrived';
            } else {
                document.getElementById('pickupETA').textContent = `${eta} mins`;
            }
        }, 10000); // Update every 10 seconds (simulated)
    } else if (type === 'destination') {
        let eta = currentBooking.estimatedDuration;
        document.getElementById('destinationETA').textContent = `${eta} mins`;
        
        const interval = setInterval(() => {
            eta--;
            if (eta <= 0) {
                clearInterval(interval);
                document.getElementById('destinationETA').textContent = 'Arriving';
            } else {
                document.getElementById('destinationETA').textContent = `${eta} mins`;
            }
        }, 15000); // Update every 15 seconds (simulated)
    }
}

function completeRide() {
    // Calculate final fare (add small random variation)
    const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
    const finalFare = currentBooking.fareEstimate * (1 + variation);
    
    // Update booking status
    currentBooking.status = 'completed';
    currentBooking.finalFare = finalFare;
    currentBooking.completedTime = new Date().toISOString();
    
    // Save ride to history
    saveRideToHistory(currentBooking);
    
    // Update driver availability
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const driverIndex = drivers.findIndex(d => d.id === currentBooking.driver.id);
    if (driverIndex !== -1) {
        drivers[driverIndex].status = 'available';
        drivers[driverIndex].completedRides++;
        localStorage.setItem('availableDrivers', JSON.stringify(drivers));
    }
    
    // Show completion modal
    showRideCompleteModal(finalFare);
}

function showRideCompleteModal(finalFare) {
    const modal = document.getElementById('rideCompleteModal');
    
    document.getElementById('finalFare').textContent = formatCurrency(finalFare);
    document.getElementById('finalDistance').textContent = `${currentBooking.distance.toFixed(1)} miles`;
    document.getElementById('finalDuration').textContent = `${currentBooking.estimatedDuration} mins`;
    
    // Setup star rating
    setupStarRating();
    
    modal.style.display = 'block';
}

function setupStarRating() {
    const stars = document.querySelectorAll('#starRating i');
    let selectedRating = 5; // Default to 5 stars
    
    // Set all stars as active by default
    stars.forEach(star => star.classList.add('active'));
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.rating);
            
            stars.forEach((s, index) => {
                if (index < selectedRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
        
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.dataset.rating);
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.style.color = '#ffc107';
                } else {
                    s.style.color = '#ddd';
                }
            });
        });
        
        star.addEventListener('mouseleave', function() {
            stars.forEach((s, index) => {
                if (index < selectedRating) {
                    s.style.color = '#ffc107';
                } else {
                    s.style.color = '#ddd';
                }
            });
        });
    });
    
    // Store rating for submission
    window.currentRating = selectedRating;
}

function submitRating() {
    const rating = window.currentRating || 5;
    const comment = document.getElementById('rideComment').value;
    
    // Save rating
    currentBooking.rating = rating;
    currentBooking.comment = comment;
    
    // Update ride in history
    const rides = JSON.parse(localStorage.getItem('rideHistory_' + getCurrentUserId()) || '[]');
    const rideIndex = rides.findIndex(r => r.id === currentBooking.id);
    if (rideIndex !== -1) {
        rides[rideIndex] = currentBooking;
        localStorage.setItem('rideHistory_' + getCurrentUserId(), JSON.stringify(rides));
    }
    
    showNotification('Thank you for your rating!', 'success');
    closeRideComplete();
}

function closeRideComplete() {
    document.getElementById('rideCompleteModal').style.display = 'none';
    resetBookingForm();
    loadRecentRides(); // Refresh recent rides
}

function resetBookingForm() {
    document.getElementById('rideStatus').style.display = 'none';
    document.querySelector('.booking-form-card').style.display = 'block';
    
    // Reset form
    document.getElementById('bookingForm').reset();
    document.getElementById('fareEstimate').style.display = 'none';
    document.getElementById('bookRideBtn').disabled = true;
    
    // Reset selections
    selectedRideType = null;
    currentBooking = null;
    
    document.querySelectorAll('.ride-type-option').forEach(option => {
        option.classList.remove('selected');
    });
}

function cancelRide() {
    if (currentBooking && currentBooking.status !== 'completed') {
        // Update driver availability
        if (currentBooking.driver) {
            const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
            const driverIndex = drivers.findIndex(d => d.id === currentBooking.driver.id);
            if (driverIndex !== -1) {
                drivers[driverIndex].status = 'available';
                localStorage.setItem('availableDrivers', JSON.stringify(drivers));
            }
        }
        
        showNotification('Ride cancelled successfully', 'info');
        resetBookingForm();
    }
}

function contactDriver() {
    if (currentBooking && currentBooking.driver) {
        showNotification(`Calling ${currentBooking.driver.name}...`, 'info');
    }
}

function messageDriver() {
    if (currentBooking && currentBooking.driver) {
        showNotification('Message sent to driver', 'success');
    }
}

function saveRideToHistory(ride) {
    const userId = getCurrentUserId();
    const rides = JSON.parse(localStorage.getItem('rideHistory_' + userId) || '[]');
    rides.unshift(ride); // Add to beginning of array
    
    // Keep only last 50 rides
    if (rides.length > 50) {
        rides.splice(50);
    }
    
    localStorage.setItem('rideHistory_' + userId, JSON.stringify(rides));
}

function loadRecentRides() {
    const userId = getCurrentUserId();
    const rides = JSON.parse(localStorage.getItem('rideHistory_' + userId) || '[]');
    const recentRides = rides.slice(0, 3); // Show only 3 most recent
    
    const container = document.getElementById('recentRides');
    if (recentRides.length === 0) {
        container.innerHTML = '<p>No recent rides</p>';
        return;
    }
    
    container.innerHTML = recentRides.map(ride => `
        <div class="ride-item">
            <div class="ride-info">
                <div class="ride-route">${ride.pickupLocation} → ${ride.destination}</div>
                <div class="ride-date">${formatDateTime(ride.completedTime || ride.requestTime)}</div>
            </div>
            <div class="ride-fare">${formatCurrency(ride.finalFare || ride.fareEstimate)}</div>
        </div>
    `).join('');
}

function showAvailableDrivers() {
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const availableDrivers = drivers.filter(d => d.status === 'available');
    const markersContainer = document.getElementById('driverMarkers');
    
    markersContainer.innerHTML = availableDrivers.slice(0, 3).map((driver, index) => `
        <div class="driver-marker" style="
            top: ${20 + index * 25}%;
            left: ${30 + index * 20}%;
        ">
            <i class="fas fa-car"></i>
        </div>
    `).join('');
}

function getCurrentUserId() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return currentUser.email || 'anonymous';
}

function logout() {
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1000);
}
