# RideNow - Uber Clone Website

A comprehensive Uber-like ride-sharing platform built with modern web technologies. This project demonstrates a fully functional ride-booking system with both rider and driver interfaces.

## 🚗 Features

### For Riders
- **User Registration & Authentication** - Secure signup and login system
- **Real-time Ride Booking** - Request rides with live driver matching
- **Multiple Ride Types** - Economy, Premium, and Shared options
- **Dynamic Fare Calculation** - Real-time pricing based on distance and time
- **Live Tracking** - Simulated real-time location tracking
- **Trip History** - Complete ride history with detailed breakdowns
- **Rating System** - Rate drivers and leave feedback
- **Responsive Design** - Mobile-first, cross-device compatibility

### For Drivers
- **Driver Dashboard** - Comprehensive earnings and statistics tracking
- **Go Online/Offline Toggle** - Control availability status
- **Ride Request Management** - Accept or decline incoming ride requests
- **Trip Progression Tracking** - Step-by-step ride completion flow
- **Earnings Analytics** - Daily, weekly, monthly earning reports
- **Payment Breakdown** - Detailed fare and commission calculations
- **Driver Tips & Resources** - Best practice guidelines

### Technical Features
- **Geolocation Services** - Browser-based location detection
- **Local Storage Persistence** - Data persistence across sessions
- **Simulated Real-time Updates** - Mock live driver locations and ETAs
- **Progressive Web App Ready** - Optimized for mobile installation
- **Accessibility Compliant** - WCAG guidelines followed
- **Performance Optimized** - Fast loading and smooth interactions

## 🛠 Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** CSS Grid, Flexbox, Custom Properties
- **Icons:** Font Awesome 6
- **Storage:** Browser LocalStorage
- **APIs:** Simulated geolocation and mapping services

## 📱 Pages & Functionality

### Main Landing Page (`index.html`)
- Hero section with app preview
- Service offerings overview
- User authentication modals
- Responsive navigation

### Rider Dashboard (`rider/dashboard.html`)
- Interactive booking form with autocomplete
- Live map with available drivers
- Real-time fare estimation
- Trip progress tracking
- Recent rides overview

### Driver Dashboard (`driver/dashboard.html`)
- Online/offline status toggle
- Real-time ride request notifications
- Active ride management interface
- Statistics and earnings overview
- Driver tips and resources

### Trip History (`rider/history.html`)
- Comprehensive ride history with filters
- Detailed trip breakdowns
- Fare analysis and receipts
- Rating and feedback system

### Earnings Dashboard (`driver/earnings.html`)
- Detailed earnings analytics
- Interactive charts and graphs
- Payment schedules and breakdowns
- Performance metrics

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in a modern web browser
3. **Sign Up** as either a rider or driver
4. **Explore** the features:
   - As a rider: Book rides, view history, rate drivers
   - As a driver: Go online, accept rides, track earnings

## 🎯 Key Features Demonstration

### Ride Booking Flow
1. Enter pickup location (auto-detects current location)
2. Select destination from popular locations
3. Choose ride type (Economy/Premium/Shared)
4. View fare estimate and confirm booking
5. Real-time driver matching and assignment
6. Live trip tracking with ETA updates
7. Trip completion and rating system

### Driver Experience
1. Toggle online status to receive ride requests
2. View incoming requests with passenger details
3. Accept or decline rides within time limit
4. Navigate through trip stages (pickup → in-transit → complete)
5. View real-time earnings and statistics
6. Access detailed earnings reports and analytics

## 💡 Simulated Real-World Features

- **GPS Tracking:** Browser geolocation with fallback coordinates
- **Live Updates:** Simulated real-time driver movement and ETAs
- **Payment Processing:** Mock payment calculations and breakdowns
- **Driver Matching:** Algorithm-based driver assignment
- **Surge Pricing:** Dynamic pricing based on demand simulation
- **Push Notifications:** Browser notifications for ride updates

## 🎨 Design Highlights

- **Modern UI/UX:** Clean, intuitive interface inspired by leading ride-sharing apps
- **Mobile-First:** Responsive design optimized for all screen sizes
- **Accessibility:** High contrast, keyboard navigation, screen reader support
- **Performance:** Optimized images, efficient CSS, minimal JavaScript
- **Brand Consistency:** Cohesive color scheme and typography throughout

## 📊 Data Management

- **Local Storage:** Persistent data without requiring a backend
- **User Profiles:** Separate rider and driver account management
- **Trip Records:** Complete ride history with detailed metadata
- **Earnings Tracking:** Comprehensive financial reporting
- **Driver Metrics:** Performance statistics and ratings

## 🔧 Technical Implementation

### Authentication System
- Client-side session management
- Role-based access control (rider/driver)
- Persistent login state across sessions

### Booking Engine
- Real-time fare calculation algorithm
- Driver matching based on proximity and availability
- Trip state management with progress tracking

### Map Integration
- Simulated mapping service with coordinate handling
- Route calculation and distance measurement
- Real-time location updates and marker management

### Payment System
- Dynamic pricing with multiple fare components
- Commission calculations and earnings distribution
- Detailed transaction history and reporting

## 🌟 Future Enhancements

- **Backend Integration:** Real database and API connections
- **Real-time Communication:** WebSocket integration for live updates
- **Advanced Mapping:** Integration with Google Maps or Mapbox
- **Push Notifications:** Browser notification API implementation
- **Offline Support:** Service worker for offline functionality
- **Multi-language Support:** Internationalization and localization
- **Advanced Analytics:** Detailed reporting and business intelligence

## 👨‍💻 Creator

**Created by: shivansh**

---

This project demonstrates modern web development practices and provides a comprehensive example of a ride-sharing platform implementation. The codebase is well-structured, documented, and ready for further development or educational use.
