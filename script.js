// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
});

// Global Search Functionality
function performSearch() {
    const searchTerm = document.getElementById('globalSearch').value.toLowerCase().trim();
    
    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }
    
    // Search in question papers
    searchInSection('papersGrid', searchTerm);
    
    // Search in e-books
    searchInSection('booksGrid', searchTerm);
    
    // Scroll to results
    if (searchTerm) {
        document.getElementById('question-papers').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Show search results notification
        showSearchNotification(searchTerm);
    }
}

function searchInSection(gridId, searchTerm) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    const items = grid.children;
    let visibleCount = 0;
    
    Array.from(items).forEach(item => {
        const text = item.textContent.toLowerCase();
        const isVisible = text.includes(searchTerm);
        
        if (isVisible) {
            item.style.display = 'block';
            item.classList.add('fade-in');
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    return visibleCount;
}

function showSearchNotification(searchTerm) {
    // Create or update notification
    let notification = document.getElementById('searchNotification');
    
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'searchNotification';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 1500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        document.body.appendChild(notification);
    }
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-search"></i>
            <span>Searching for "${searchTerm}"...</span>
            <button onclick="clearSearch()" style="background: none; border: none; color: white; margin-left: 1rem; cursor: pointer;">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

function clearSearch() {
    // Clear search input
    document.getElementById('globalSearch').value = '';
    
    // Show all items
    const grids = ['papersGrid', 'booksGrid'];
    grids.forEach(gridId => {
        const grid = document.getElementById(gridId);
        if (grid) {
            Array.from(grid.children).forEach(item => {
                item.style.display = 'block';
            });
        }
    });
    
    // Remove notification
    const notification = document.getElementById('searchNotification');
    if (notification) {
        notification.remove();
    }
    
    // Reset filters
    resetAllFilters();
}

// Question Papers Filter Functionality
function filterQuestionPapers(category) {
    const papers = document.querySelectorAll('#papersGrid .paper-card');
    const filterBtns = document.querySelectorAll('#question-papers .filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter papers
    papers.forEach(paper => {
        if (category === 'all' || paper.dataset.category === category) {
            paper.style.display = 'block';
            paper.classList.add('fade-in');
        } else {
            paper.style.display = 'none';
        }
    });
    
    // Add smooth animation
    setTimeout(() => {
        papers.forEach(paper => {
            if (paper.style.display !== 'none') {
                paper.classList.remove('fade-in');
            }
        });
    }, 800);
}

// E-books Filter Functionality
function filterEbooks(category) {
    const books = document.querySelectorAll('#booksGrid .book-card');
    const filterBtns = document.querySelectorAll('#ebooks .filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter books
    books.forEach(book => {
        const bookCategories = book.dataset.category.split(' ');
        const shouldShow = category === 'all' || bookCategories.includes(category);
        
        if (shouldShow) {
            book.style.display = 'block';
            book.classList.add('fade-in');
        } else {
            book.style.display = 'none';
        }
    });
    
    // Add smooth animation
    setTimeout(() => {
        books.forEach(book => {
            if (book.style.display !== 'none') {
                book.classList.remove('fade-in');
            }
        });
    }, 800);
}

function resetAllFilters() {
    // Reset question papers filter
    const paperFilterBtns = document.querySelectorAll('#question-papers .filter-btn');
    paperFilterBtns.forEach((btn, index) => {
        if (index === 0) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    
    // Reset e-books filter
    const bookFilterBtns = document.querySelectorAll('#ebooks .filter-btn');
    bookFilterBtns.forEach((btn, index) => {
        if (index === 0) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

// Download Functions
function downloadPaper(paperId) {
    showDownloadModal('Question Paper', paperId);
    
    // Simulate download
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = `#${paperId}`;
        link.download = `${paperId}-question-paper.pdf`;
        link.click();
        
        showNotification('Download started!', 'success');
    }, 1000);
}

function downloadBook(bookId) {
    showDownloadModal('E-Book', bookId);
    
    // Simulate download
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = `#${bookId}`;
        link.download = `${bookId}-ebook.pdf`;
        link.click();
        
        showNotification('Download started!', 'success');
    }, 1000);
}

// Preview Functions
function viewPaper(paperId) {
    showPreviewModal('Question Paper Preview', `
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-file-pdf" style="font-size: 4rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Question Paper Preview</h3>
            <p style="margin: 1rem 0;">This is a preview of the ${paperId} question paper.</p>
            <p style="color: #666;">In a real implementation, this would show the actual PDF content or a document viewer.</p>
            <button class="btn-primary" onclick="downloadPaper('${paperId}')" style="margin-top: 1rem;">
                <i class="fas fa-download"></i> Download Full Paper
            </button>
        </div>
    `);
}

function readOnline(bookId) {
    showPreviewModal('Online Reader', `
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-book-reader" style="font-size: 4rem; color: #667eea; margin-bottom: 1rem;"></i>
            <h3>Online Book Reader</h3>
            <p style="margin: 1rem 0;">Opening ${bookId} in online reader...</p>
            <p style="color: #666;">In a real implementation, this would open an embedded PDF reader or book reader interface.</p>
            <button class="btn-primary" onclick="downloadBook('${bookId}')" style="margin-top: 1rem;">
                <i class="fas fa-download"></i> Download Book
            </button>
        </div>
    `);
}

// Modal Functions
function showPreviewModal(title, content) {
    const modal = document.getElementById('previewModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    
    // Add animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function showDownloadModal(type, id) {
    const content = `
        <div style="text-align: center; padding: 2rem;">
            <div class="loading" style="margin-bottom: 1rem;"></div>
            <h3>Preparing Download...</h3>
            <p>Please wait while we prepare your ${type.toLowerCase()} for download.</p>
        </div>
    `;
    showPreviewModal(`Downloading ${type}`, content);
    
    // Auto close after 3 seconds
    setTimeout(() => {
        const modal = document.getElementById('previewModal');
        modal.style.display = 'none';
    }, 3000);
}

// Close modal when clicking outside or on close button
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('previewModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 2000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    const icon = type === 'success' ? 'fas fa-check-circle' : 
                 type === 'error' ? 'fas fa-exclamation-circle' : 
                 'fas fa-info-circle';
    
    notification.innerHTML = `
        <i class="${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Search on Enter key press
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Live search (optional)
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                if (this.value.length > 2) {
                    performSearch();
                } else if (this.value.length === 0) {
                    clearSearch();
                }
            }, 500);
        });
    }
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add scroll animations
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe cards and sections
    const elementsToAnimate = document.querySelectorAll('.paper-card, .book-card, .feature');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', addScrollAnimations);

// Add loading states for better UX
function showLoadingState(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <div class="loading" style="margin-bottom: 1rem;"></div>
                <p>Loading content...</p>
            </div>
        `;
    }
}

// Statistics counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace('+', ''));
        let current = 0;
        const increment = target / 50; // Animation speed
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Initialize counter animations
document.addEventListener('DOMContentLoaded', animateCounters);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('previewModal');
        if (modal && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    }
    
    // Quick search with Ctrl+K
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('globalSearch');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Add dark mode toggle (bonus feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Initialize dark mode from localStorage
document.addEventListener('DOMContentLoaded', function() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
});

console.log('College E-Library initialized successfully! 📚');
console.log('Created by Shivansh 👨‍💻');
