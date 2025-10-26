// Geolocation and mapping functionality
let userLocation = null;
let watchPositionId = null;

// Initialize geolocation services
function initializeGeolocation() {
    if ('geolocation' in navigator) {
        getCurrentLocation();
    } else {
        console.log('Geolocation is not supported by this browser');
        // Use default San Francisco location as fallback
        userLocation = { lat: 37.7749, lng: -122.4194 };
    }
}

function getCurrentLocation() {
    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
    };

    navigator.geolocation.getCurrentPosition(
        handleLocationSuccess,
        handleLocationError,
        options
    );
}

function handleLocationSuccess(position) {
    userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy
    };

    console.log('Location obtained:', userLocation);
    
    // Update pickup location if on booking page
    updatePickupLocation();
    
    // Notify other parts of the app that location is available
    dispatchLocationEvent();
}

function handleLocationError(error) {
    console.log('Location error:', error);
    
    switch(error.code) {
        case error.PERMISSION_DENIED:
            showNotification('Location access denied. Using default location.', 'warning');
            break;
        case error.POSITION_UNAVAILABLE:
            showNotification('Location information unavailable. Using default location.', 'warning');
            break;
        case error.TIMEOUT:
            showNotification('Location request timed out. Using default location.', 'warning');
            break;
    }
    
    // Use default San Francisco location as fallback
    userLocation = { lat: 37.7749, lng: -122.4194 };
    dispatchLocationEvent();
}

function startWatchingLocation() {
    if ('geolocation' in navigator && !watchPositionId) {
        const options = {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000 // 1 minute
        };

        watchPositionId = navigator.geolocation.watchPosition(
            handleLocationSuccess,
            handleLocationError,
            options
        );
    }
}

function stopWatchingLocation() {
    if (watchPositionId) {
        navigator.geolocation.clearWatch(watchPositionId);
        watchPositionId = null;
    }
}

function updatePickupLocation() {
    const pickupInput = document.getElementById('pickupLocation');
    if (pickupInput && userLocation) {
        // Reverse geocoding simulation
        reverseGeocode(userLocation.lat, userLocation.lng)
            .then(address => {
                pickupInput.placeholder = address;
            });
    }
}

function dispatchLocationEvent() {
    const event = new CustomEvent('locationUpdated', {
        detail: { location: userLocation }
    });
    document.dispatchEvent(event);
}

// Simulated reverse geocoding
async function reverseGeocode(lat, lng) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate a realistic address based on coordinates
    const addresses = [
        '123 Market St, San Francisco, CA',
        '456 Mission St, San Francisco, CA',
        '789 Powell St, San Francisco, CA',
        '321 Union Square, San Francisco, CA',
        '654 Lombard St, San Francisco, CA'
    ];
    
    return addresses[Math.floor(Math.random() * addresses.length)];
}

// Simulated geocoding (address to coordinates)
async function geocodeAddress(address) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate coordinates within San Francisco area
    const baseLat = 37.7749;
    const baseLng = -122.4194;
    
    return {
        lat: baseLat + (Math.random() - 0.5) * 0.1,
        lng: baseLng + (Math.random() - 0.5) * 0.1
    };
}

// Calculate distance between two points using Haversine formula
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 3958.8; // Earth's radius in miles
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
              
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance;
}

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

// Estimate travel time based on distance
function estimateTravelTime(distance) {
    // Average city speed: 25 mph
    // Add some randomness for traffic conditions
    const baseSpeed = 25;
    const trafficFactor = 0.7 + Math.random() * 0.6; // 0.7 to 1.3
    const effectiveSpeed = baseSpeed * trafficFactor;
    
    const timeInHours = distance / effectiveSpeed;
    const timeInMinutes = Math.round(timeInHours * 60);
    
    return Math.max(5, timeInMinutes); // Minimum 5 minutes
}

// Find nearby drivers
function findNearbyDrivers(location, radiusMiles = 5) {
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    const availableDrivers = drivers.filter(driver => driver.status === 'available');
    
    const nearbyDrivers = availableDrivers.filter(driver => {
        const distance = calculateDistance(
            location.lat, location.lng,
            driver.location.lat, driver.location.lng
        );
        return distance <= radiusMiles;
    });
    
    // Sort by distance
    nearbyDrivers.sort((a, b) => {
        const distanceA = calculateDistance(
            location.lat, location.lng,
            a.location.lat, a.location.lng
        );
        const distanceB = calculateDistance(
            location.lat, location.lng,
            b.location.lat, b.location.lng
        );
        return distanceA - distanceB;
    });
    
    return nearbyDrivers;
}

// Route calculation (simplified)
function calculateRoute(startLat, startLng, endLat, endLng) {
    const distance = calculateDistance(startLat, startLng, endLat, endLng);
    const duration = estimateTravelTime(distance);
    
    // Generate simplified route points
    const routePoints = [
        { lat: startLat, lng: startLng },
        { lat: endLat, lng: endLng }
    ];
    
    // Add some intermediate points for longer routes
    if (distance > 2) {
        const midLat = (startLat + endLat) / 2;
        const midLng = (startLng + endLng) / 2;
        
        // Add slight variations to make route look more realistic
        routePoints.splice(1, 0, {
            lat: midLat + (Math.random() - 0.5) * 0.01,
            lng: midLng + (Math.random() - 0.5) * 0.01
        });
    }
    
    return {
        distance: distance,
        duration: duration,
        points: routePoints
    };
}

// Map simulation functions
function createMapMarker(lat, lng, type, info) {
    return {
        id: Math.random().toString(36).substr(2, 9),
        lat: lat,
        lng: lng,
        type: type, // 'pickup', 'destination', 'driver', 'user'
        info: info
    };
}

function updateMapMarkers(markers) {
    // This would update the visual map markers
    console.log('Updating map markers:', markers);
    
    // In a real app, this would interact with a mapping service like Google Maps
    // For simulation, we'll update the mock map in the UI
    updateMockMap(markers);
}

function updateMockMap(markers) {
    const mapContainer = document.querySelector('.driver-markers');
    if (!mapContainer) return;
    
    // Clear existing markers
    mapContainer.innerHTML = '';
    
    // Add driver markers
    const driverMarkers = markers.filter(marker => marker.type === 'driver');
    driverMarkers.slice(0, 3).forEach((marker, index) => {
        const markerElement = document.createElement('div');
        markerElement.className = 'driver-marker';
        markerElement.style.top = `${20 + index * 25}%`;
        markerElement.style.left = `${30 + index * 20}%`;
        markerElement.innerHTML = '<i class="fas fa-car"></i>';
        markerElement.title = `Driver: ${marker.info?.name || 'Available'}`;
        
        mapContainer.appendChild(markerElement);
    });
}

// Simulate real-time location updates for drivers
function simulateDriverMovement() {
    const drivers = JSON.parse(localStorage.getItem('availableDrivers') || '[]');
    let updated = false;
    
    drivers.forEach(driver => {
        // Randomly move drivers slightly (simulate real movement)
        if (Math.random() < 0.3) { // 30% chance to move
            const moveDistance = 0.002; // About 0.1 miles
            driver.location.lat += (Math.random() - 0.5) * moveDistance;
            driver.location.lng += (Math.random() - 0.5) * moveDistance;
            updated = true;
        }
    });
    
    if (updated) {
        localStorage.setItem('availableDrivers', JSON.stringify(drivers));
        
        // Update map if user location is available
        if (userLocation) {
            const nearbyDrivers = findNearbyDrivers(userLocation);
            const markers = nearbyDrivers.map(driver => 
                createMapMarker(driver.location.lat, driver.location.lng, 'driver', driver)
            );
            updateMapMarkers(markers);
        }
    }
}

// Initialize geolocation when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeGeolocation();
    
    // Simulate driver movement every 30 seconds
    setInterval(simulateDriverMovement, 30000);
});

// Listen for location updates
document.addEventListener('locationUpdated', function(event) {
    console.log('Location updated:', event.detail.location);
    
    // Update nearby drivers display
    const nearbyDrivers = findNearbyDrivers(event.detail.location);
    const markers = nearbyDrivers.map(driver => 
        createMapMarker(driver.location.lat, driver.location.lng, 'driver', driver)
    );
    updateMapMarkers(markers);
});

// Cleanup when page is unloaded
window.addEventListener('beforeunload', function() {
    stopWatchingLocation();
});

// Export functions for use by other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getCurrentLocation,
        calculateDistance,
        estimateTravelTime,
        findNearbyDrivers,
        calculateRoute,
        geocodeAddress,
        reverseGeocode
    };
}
