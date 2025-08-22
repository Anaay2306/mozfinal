// DOM Elements
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const themeToggle = document.getElementById('theme-toggle');
const eventsGrid = document.getElementById('events-grid');
const calendarContainer = document.getElementById('calendar-container');
const calendarViewBtn = document.getElementById('calendar-view-btn');
const addEventBtn = document.getElementById('add-event-btn');
const calendarGrid = document.getElementById('calendar-grid');
const currentMonth = document.getElementById('current-month');
const prevMonth = document.getElementById('prev-month');
const nextMonth = document.getElementById('next-month');
const rsvpModal = document.getElementById('rsvp-modal');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const rsvpForm = document.getElementById('rsvp-form');

// Add Event Modal elements
const addEventModal = document.getElementById('add-event-modal');
const addEventModalClose = document.getElementById('add-event-modal-close');
const addEventModalCancel = document.getElementById('add-event-modal-cancel');
const addEventForm = document.getElementById('add-event-form');
const eventDateInput = document.getElementById('event-date');
const eventTimeInput = document.getElementById('event-time');
const eventAllDayCheckbox = document.getElementById('event-all-day');

// Authentication elements
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const userMenu = document.getElementById('user-menu');
const userMenuBtn = document.getElementById('user-menu-btn');
const userDropdown = document.getElementById('user-dropdown');
const userName = document.getElementById('user-name');
const profileLink = document.getElementById('profile-link');
const logoutLink = document.getElementById('logout-link');

// Modal elements
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const profileModal = document.getElementById('profile-modal');
const loginModalClose = document.getElementById('login-modal-close');
const registerModalClose = document.getElementById('register-modal-close');
const profileModalClose = document.getElementById('profile-modal-close');
const loginModalCancel = document.getElementById('login-modal-cancel');
const registerModalCancel = document.getElementById('register-modal-cancel');
const profileModalCancel = document.getElementById('profile-modal-cancel');

// Form elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const profileForm = document.getElementById('profile-form');

// Cursor Animation Elements
const cursorDot = document.querySelector('.cursor-dot');
const cursorTrail = document.querySelector('.cursor-trail');
const cursorParticles = document.querySelector('.cursor-particles');

// API Base URL
const API_BASE_URL = window.location.origin + '/api';

// App State
let currentUser = null;
let currentTheme = localStorage.getItem('theme') || 'dark';
let events = [];
let calendarEvents = [];
let currentDate = new Date();
let selectedMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
let selectedDate = null;

// Cursor Animation State
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let isHovering = false;
let isClicking = false;
let particleCount = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCursorAnimation();
    initializeTheme();
    initializeNavigation();
    // Removed feature in simplified UI: authentication, events list rendering, filters, calendar, add-event modal, RSVP, and forms
    // initializeAuthentication();
    // initializeEvents();
    // initializeCalendarView();
    // initializeCalendar();
    // initializeAddEventModal();
    // initializeForms();
    initializeScrollEffects();
    // loadUserFromStorage();
    // fetchEvents();
    // fetchCalendarEvents();
    // initializeLogoSpin(); // disabled per request to stop logo spinning
    initializeInteractiveLogo();
});

// Fluid Cursor Animation
function initializeCursorAnimation() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create particles on mouse move with reduced frequency
        if (Math.random() < 0.05) {
            createParticle(e.clientX, e.clientY);
        }
        
        // Special effects for hero section
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const rect = heroSection.getBoundingClientRect();
            if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
                // Enhanced particle creation in hero section
                if (Math.random() < 0.15) {
                    createHeroParticle(e.clientX, e.clientY);
                }
            }
        }
    });
    
    // Mouse enter/leave events for hover effects
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .btn, .nav-link, .feature-card, .story-card, .event-card, .team-member');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            isHovering = true;
            cursorDot.classList.add('hover');
            cursorTrail.classList.add('hover');
            
            // Create entrance particles
            const rect = element.getBoundingClientRect();
            createEntranceParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
        });
        
        element.addEventListener('mouseleave', () => {
            isHovering = false;
            cursorDot.classList.remove('hover');
            cursorTrail.classList.remove('hover');
        });
        
        element.addEventListener('mousedown', () => {
            isClicking = true;
            cursorDot.classList.add('click');
            cursorTrail.classList.add('click');
            createParticleBurst(mouseX, mouseY);
        });
        
        element.addEventListener('mouseup', () => {
            isClicking = false;
            cursorDot.classList.remove('click');
            cursorTrail.classList.remove('click');
        });
    });
    
    // Click events for particle bursts
    document.addEventListener('click', (e) => {
        createParticleBurst(e.clientX, e.clientY);
    });
    
    // Window resize handler
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            cursorDot.style.display = 'none';
            cursorTrail.style.display = 'none';
        } else {
            cursorDot.style.display = 'block';
            cursorTrail.style.display = 'block';
        }
    });
    
    // Animation loop
    animateCursor();
}

function animateCursor() {
    // Smooth cursor following with easing
    const ease = 0.15;
    cursorX += (mouseX - cursorX) * ease;
    cursorY += (mouseY - cursorY) * ease;
    
    // Update cursor positions
    if (cursorDot) {
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
    }
    
    if (cursorTrail) {
        cursorTrail.style.left = (cursorX - 10) + 'px';
        cursorTrail.style.top = (cursorY - 10) + 'px';
    }
    
    // Continue animation
    requestAnimationFrame(animateCursor);
}

// Interactive 3D logo rotation on click (top-level scope)
function initializeInteractiveLogo() {
    const flip = document.getElementById('interactive-logo');
    if (!flip) return;

    let isAnimating = false;

    const onClick = () => {
        if (isAnimating) return;
        isAnimating = true;
        flip.classList.add('is-rotating');

        // Remove class after 1s to reset to front-facing
        setTimeout(() => {
            flip.classList.remove('is-rotating');
            isAnimating = false;
        }, 1000);
    };

    flip.addEventListener('click', onClick);
}

function createParticle(x, y) {
    if (particleCount > 30) return; // Limit particles
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    // Random movement
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 2 + 1;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    particle.style.setProperty('--x', vx + 'px');
    particle.style.setProperty('--y', vy + 'px');
    
    cursorParticles.appendChild(particle);
    particleCount++;
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            particleCount--;
        }
    }, 1000);
}

function createHeroParticle(x, y) {
    if (particleCount > 40) return;
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.background = 'var(--neon-green)';
    particle.style.boxShadow = '0 0 10px var(--neon-green)';
    
    // Upward floating movement for hero particles
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 3 + 2;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 2; // Upward bias
    
    particle.style.setProperty('--x', vx + 'px');
    particle.style.setProperty('--y', vy + 'px');
    
    cursorParticles.appendChild(particle);
    particleCount++;
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            particleCount--;
        }
    }, 1500);
}

function createEntranceParticles(x, y) {
    const entranceCount = 5;
    
    for (let i = 0; i < entranceCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.background = 'var(--neon-green)';
        particle.style.boxShadow = '0 0 8px var(--neon-green)';
        
        // Radial entrance pattern
        const angle = (i / entranceCount) * Math.PI * 2;
        const distance = Math.random() * 20 + 10;
        const vx = Math.cos(angle) * distance;
        const vy = Math.sin(angle) * distance;
        
        particle.style.setProperty('--x', vx + 'px');
        particle.style.setProperty('--y', vy + 'px');
        
        cursorParticles.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
    }
}

function createParticleBurst(x, y) {
    const burstCount = 8;
    
    for (let i = 0; i < burstCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle particle-burst';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        // Radial burst pattern
        const angle = (i / burstCount) * Math.PI * 2;
        const distance = Math.random() * 30 + 20;
        const vx = Math.cos(angle) * distance;
        const vy = Math.sin(angle) * distance;
        
        particle.style.setProperty('--x', vx + 'px');
        particle.style.setProperty('--y', vy + 'px');
        
        cursorParticles.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
    }
}

// Theme Management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon(currentTheme);
        
        // Update user preference if logged in
        if (currentUser) {
            updateUserTheme(currentTheme);
        }
    });
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

async function updateUserTheme(theme) {
    try {
        const response = await fetch(`${API_BASE_URL}/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ theme_preference: theme })
        });
    } catch (error) {
        console.error('Error updating theme preference:', error);
    }
}

// Authentication Management
function initializeAuthentication() {
    // Login button
    loginBtn.addEventListener('click', () => {
        showModal(loginModal);
    });

    // Register button
    registerBtn.addEventListener('click', () => {
        showModal(registerModal);
    });

    // User menu
    userMenuBtn.addEventListener('click', () => {
        userDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!userMenu.contains(e.target)) {
            userDropdown.classList.remove('active');
        }
    });

    // Profile link
    profileLink.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(profileModal);
        loadUserProfile();
    });

    // Logout link
    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // Modal close buttons
    loginModalClose.addEventListener('click', () => hideModal(loginModal));
    registerModalClose.addEventListener('click', () => hideModal(registerModal));
    profileModalClose.addEventListener('click', () => hideModal(profileModal));
    loginModalCancel.addEventListener('click', () => hideModal(loginModal));
    registerModalCancel.addEventListener('click', () => hideModal(registerModal));
    profileModalCancel.addEventListener('click', () => hideModal(profileModal));

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    profileForm.addEventListener('submit', handleProfileUpdate);
}

async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(loginForm);
    const data = {
        username: formData.get('username'),
        password: formData.get('password')
    };

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem('token', result.token);
            currentUser = result.user;
            updateAuthUI();
            hideModal(loginModal);
            showNotification('Login successful!', 'success');
            loginForm.reset();
        } else {
            showNotification(result.error, 'error');
        }
    } catch (error) {
        showNotification('Login failed. Please try again.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(registerForm);
    const data = {
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
        full_name: formData.get('full_name')
    };

    if (data.password !== formData.get('confirm_password')) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem('token', result.token);
            currentUser = result.user;
            updateAuthUI();
            hideModal(registerModal);
            showNotification('Registration successful!', 'success');
            registerForm.reset();
        } else {
            showNotification(result.error, 'error');
        }
    } catch (error) {
        showNotification('Registration failed. Please try again.', 'error');
    }
}

async function handleProfileUpdate(e) {
    e.preventDefault();
    const formData = new FormData(profileForm);
    const data = {
        full_name: formData.get('full_name'),
        bio: formData.get('bio'),
        theme_preference: formData.get('theme_preference')
    };

    try {
        const response = await fetch(`${API_BASE_URL}/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            currentUser = { ...currentUser, ...data };
            updateAuthUI();
            hideModal(profileModal);
            showNotification('Profile updated successfully!', 'success');
        } else {
            showNotification(result.error, 'error');
        }
    } catch (error) {
        showNotification('Profile update failed. Please try again.', 'error');
    }
}

function logout() {
    localStorage.removeItem('token');
    currentUser = null;
    updateAuthUI();
    showNotification('Logged out successfully!', 'success');
}

function loadUserFromStorage() {
    const token = localStorage.getItem('token');
    if (token) {
        // Verify token and load user data
        fetch(`${API_BASE_URL}/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => response.json())
        .then(user => {
            if (user.id) {
                currentUser = user;
                updateAuthUI();
            } else {
                localStorage.removeItem('token');
            }
        })
        .catch(() => {
            localStorage.removeItem('token');
        });
    }
}

function updateAuthUI() {
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userMenu.style.display = 'flex';
        userName.textContent = currentUser.full_name || currentUser.username;
    } else {
        loginBtn.style.display = 'block';
        registerBtn.style.display = 'block';
        userMenu.style.display = 'none';
    }
}

async function loadUserProfile() {
    if (!currentUser) return;

    document.getElementById('profile-fullname').value = currentUser.full_name || '';
    document.getElementById('profile-bio').value = currentUser.bio || '';
    document.getElementById('profile-theme').value = currentUser.theme_preference || 'dark';
}

// Modal Management
function showModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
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

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Events Management
async function fetchEvents() {
    try {
        const response = await fetch(`${API_BASE_URL}/events`);
        events = await response.json();
        renderEvents();
    } catch (error) {
        console.error('Error fetching events:', error);
        // Fallback to sample events
        events = [
            {
                id: 1,
                title: "Web Development Workshop",
                description: "Learn the fundamentals of HTML, CSS, and JavaScript in this hands-on workshop.",
                date: "2024-12-15",
                time: "10:00 AM - 2:00 PM",
                location: "Tech Hub, San Francisco",
                type: "workshop",
                icon: "fas fa-code"
            },
            {
                id: 2,
                title: "Privacy & Security Meetup",
                description: "Discuss digital privacy, online security, and protecting your data.",
                date: "2024-12-20",
                time: "6:00 PM - 8:00 PM",
                location: "Community Center",
                type: "meetup",
                icon: "fas fa-shield-alt"
            },
            {
                id: 3,
                title: "Open Source Hackathon",
                description: "24-hour hackathon focused on building open source tools for the community.",
                date: "2024-12-28",
                time: "9:00 AM - 9:00 AM (Next Day)",
                location: "Innovation Lab",
                type: "hackathon",
                icon: "fas fa-laptop-code"
            }
        ];
        renderEvents();
    }
}

async function fetchCalendarEvents() {
    try {
        const year = selectedMonth.getFullYear();
        const month = (selectedMonth.getMonth() + 1).toString().padStart(2, '0');
        const response = await fetch(`${API_BASE_URL}/calendar-events?month=${month}&year=${year}`);
        if (response.ok) {
            calendarEvents = await response.json();
            renderCalendar();
        } else {
            console.error('Failed to fetch calendar events');
        }
    } catch (error) {
        console.error('Error fetching calendar events:', error);
    }
}

function initializeEvents() {
    renderEvents();
    initializeFilters();
    // initializeCalendarView(); // Moved to new function
    // initializeCalendar(); // Moved to new function
}

function renderEvents(filterType = 'all') {
    if (!eventsGrid) return;

    const filteredEvents = filterType === 'all' 
        ? events 
        : events.filter(event => event.type === filterType);

    let eventsHTML = filteredEvents.map(event => `
        <div class="event-card" data-event-id="${event.id}">
            <div class="event-image">
                <i class="${event.icon}"></i>
            </div>
            <div class="event-content">
                <div class="event-date">
                    <i class="fas fa-calendar"></i>
                    ${formatDate(event.date)}
                </div>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
                <div class="event-meta">
                    <div class="event-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${event.location}
                    </div>
                    <div class="event-type">
                        <i class="fas fa-tag"></i>
                        ${event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </div>
                </div>
                <button class="rsvp-btn" onclick="openRSVPModal(${event.id})">
                    RSVP Now
                </button>
            </div>
        </div>
    `).join('');

    // Add 3 empty event spaces
    const emptyEventSpaces = Array(3).fill().map((_, index) => `
        <div class="event-card empty-event-card" data-empty-index="${index}">
            <div class="event-image empty-event-image">
                <i class="fas fa-plus"></i>
            </div>
            <div class="event-content">
                <div class="event-date">
                    <i class="fas fa-calendar"></i>
                    Click to add event
                </div>
                <h3 class="event-title">Add New Event</h3>
                <p class="event-description">Click here to create a new event for our community</p>
                <div class="event-meta">
                    <div class="event-location">
                        <i class="fas fa-map-marker-alt"></i>
                        Location TBD
                    </div>
                    <div class="event-type">
                        <i class="fas fa-tag"></i>
                        Choose Type
                    </div>
                </div>
                <button class="rsvp-btn add-event-btn" onclick="openAddEventModal()">
                    Add Event
                </button>
            </div>
        </div>
    `).join('');

    eventsGrid.innerHTML = eventsHTML + emptyEventSpaces;

    // Add event listeners to empty event cards
    document.querySelectorAll('.empty-event-card').forEach(card => {
        card.addEventListener('click', () => {
            openAddEventModal();
        });
    });
}

function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterType = btn.getAttribute('data-filter');
            renderEvents(filterType);
        });
    });
}

function initializeCalendarView() {
    calendarViewBtn.addEventListener('click', () => {
        const eventsGrid = document.getElementById('events-grid');
        const calendarContainer = document.getElementById('calendar-container');
        
        if (calendarContainer.style.display === 'none') {
            eventsGrid.style.display = 'none';
            calendarContainer.style.display = 'block';
            calendarViewBtn.innerHTML = '<i class="fas fa-list"></i> List View';
        } else {
            eventsGrid.style.display = 'grid';
            calendarContainer.style.display = 'none';
            calendarViewBtn.innerHTML = '<i class="fas fa-calendar-alt"></i> Calendar View';
        }
    });
}

function initializeCalendar() {
    renderCalendar();
    
    prevMonth.addEventListener('click', () => {
        selectedMonth.setMonth(selectedMonth.getMonth() - 1);
        fetchCalendarEvents();
    });
    
    nextMonth.addEventListener('click', () => {
        selectedMonth.setMonth(selectedMonth.getMonth() + 1);
        fetchCalendarEvents();
    });
}

function renderCalendar() {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    
    currentMonth.textContent = selectedMonth.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
    });
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    let calendarHTML = '';
    
    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);
        
        const isCurrentMonth = currentDate.getMonth() === month;
        const isToday = isToday(currentDate);
        const hasEvent = calendarEvents.some(event => {
            const eventDate = new Date(event.start_date);
            return eventDate.toDateString() === currentDate.toDateString();
        });
        
        calendarHTML += `
            <div class="calendar-day ${isCurrentMonth ? '' : 'other-month'} ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''} clickable" 
                 data-date="${currentDate.toISOString().split('T')[0]}">
                ${currentDate.getDate()}
            </div>
        `;
    }
    
    calendarGrid.innerHTML = calendarHTML;
    
    // Add event listeners to all days
    document.querySelectorAll('.calendar-day').forEach(day => {
        day.addEventListener('click', () => {
            const date = day.getAttribute('data-date');
            const dayEvents = calendarEvents.filter(event => event.start_date === date);
            
            if (dayEvents.length > 0) {
                // Show existing events
                showDayEvents(dayEvents);
            } else {
                // Add new event for this date
                addEventForDate(date);
            }
        });
    });
}

function isToday(date) {
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function showDayEvents(dayEvents) {
    if (dayEvents.length === 0) return;
    
    const eventList = dayEvents.map(event => `
        <div class="calendar-event" style="border-left: 3px solid ${event.color || '#007bff'}">
            <strong>${event.title}</strong><br>
            <small>${event.start_time ? event.start_time + (event.end_time ? ' - ' + event.end_time : '') : 'All Day'} - ${event.location || 'No location'}</small>
            ${event.description ? `<br><small>${event.description}</small>` : ''}
        </div>
    `).join('');
    
    // Create a modal-like popup instead of alert
    const popup = document.createElement('div');
    popup.className = 'calendar-popup';
    popup.innerHTML = `
        <div class="calendar-popup-content">
            <div class="calendar-popup-header">
                <h3>Events for ${formatDate(dayEvents[0].start_date)}</h3>
                <button class="calendar-popup-close">&times;</button>
            </div>
            <div class="calendar-popup-body">
                ${eventList}
            </div>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // Close popup when clicking close button or outside
    popup.querySelector('.calendar-popup-close').addEventListener('click', () => {
        document.body.removeChild(popup);
    });
    
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            document.body.removeChild(popup);
        }
    });
}

// RSVP Modal
function openRSVPModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    document.getElementById('modal-event-title').textContent = event.title;
    document.getElementById('rsvp-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Pre-fill form if user is logged in
    if (currentUser) {
        document.getElementById('rsvp-name').value = currentUser.full_name || currentUser.username;
        document.getElementById('rsvp-email').value = currentUser.email;
    }
}

function closeRSVPModal() {
    document.getElementById('rsvp-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('rsvp-form').reset();
}

// Add Event Modal
function initializeAddEventModal() {
    addEventBtn.addEventListener('click', () => {
        showModal(addEventModal);
        addEventForm.reset();
        eventAllDayCheckbox.checked = false;
        eventDateInput.value = new Date().toISOString().split('T')[0];
        eventTimeInput.disabled = false;
    });

    addEventModalClose.addEventListener('click', () => hideModal(addEventModal));
    addEventModalCancel.addEventListener('click', () => hideModal(addEventModal));

    // Handle all-day checkbox
    eventAllDayCheckbox.addEventListener('change', () => {
        eventTimeInput.disabled = eventAllDayCheckbox.checked;
        if (eventAllDayCheckbox.checked) {
            eventTimeInput.value = '';
        }
    });

    addEventForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!currentUser) {
            showNotification('Please login to add events', 'error');
            return;
        }

        const formData = new FormData(addEventForm);
        const data = {
            title: formData.get('title'),
            description: formData.get('description'),
            start_date: formData.get('start_date'),
            end_date: formData.get('start_date'), // Same as start date for now
            start_time: eventAllDayCheckbox.checked ? null : formData.get('start_time'),
            end_time: null,
            location: formData.get('location'),
            type: formData.get('type'),
            color: formData.get('color'),
            is_all_day: eventAllDayCheckbox.checked
        };

        try {
            const response = await fetch(`${API_BASE_URL}/calendar-events`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                showNotification('Event added successfully!', 'success');
                hideModal(addEventModal);
                fetchCalendarEvents(); // Refresh calendar
                fetchEvents(); // Refresh events list
            } else {
                showNotification(result.error || 'Failed to add event', 'error');
            }
        } catch (error) {
            console.error('Error adding event:', error);
            showNotification('Failed to add event. Please try again.', 'error');
        }
    });
}

function addEventForDate(date) {
    selectedDate = date;
    showModal(addEventModal);
    addEventForm.reset();
    eventAllDayCheckbox.checked = false;
    eventDateInput.value = date;
    eventTimeInput.disabled = false;
}

function openAddEventModal() {
    if (!currentUser) {
        showNotification('Please login to add events', 'error');
        return;
    }
    showModal(addEventModal);
    addEventForm.reset();
    eventAllDayCheckbox.checked = false;
    eventDateInput.value = new Date().toISOString().split('T')[0];
    eventTimeInput.disabled = false;
}

// Form Management
function initializeForms() {
    // RSVP form
    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(rsvpForm);
        const eventId = getCurrentEventId();
        
        const data = {
            event_id: eventId,
            name: formData.get('name'),
            email: formData.get('email'),
            dietary_requirements: formData.get('dietary'),
            notes: formData.get('notes')
        };

        try {
            const response = await fetch(`${API_BASE_URL}/rsvp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(currentUser && { 'Authorization': `Bearer ${localStorage.getItem('token')}` })
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                showNotification('RSVP submitted successfully!', 'success');
                closeRSVPModal();
                rsvpForm.reset();
            } else {
                showNotification(result.error, 'error');
            }
        } catch (error) {
            showNotification('RSVP submission failed. Please try again.', 'error');
        }
    });



    // Modal close handlers
    modalClose.addEventListener('click', closeRSVPModal);
    modalCancel.addEventListener('click', closeRSVPModal);
}

function getCurrentEventId() {
    const modalTitle = document.getElementById('modal-event-title').textContent;
    const event = events.find(e => e.title === modalTitle);
    return event ? event.id : null;
}

// Scroll Effects
function initializeScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .story-card, .team-member, .event-card').forEach(el => {
        observer.observe(el);
    });

    // Typewriter effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typewriter effect when hero section is visible
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    heroObserver.unobserve(entry.target);
                }
            });
        });
        
        heroObserver.observe(document.querySelector('.hero'));
    }
}

// Initialize logo spin animation
function initializeLogoSpin() {
    const logo = document.querySelector('.spin-logo');
    if (!logo) return;

    const start = () => logo.classList.add('spin-active');

    if (logo.complete) {
        // Image already loaded (from cache); start next frame to ensure layout is ready
        requestAnimationFrame(start);
    } else {
        // Start once image finishes loading
        logo.addEventListener('load', () => requestAnimationFrame(start), { once: true });
    }
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        background: var(--primary-green);
        border: 1px solid var(--neon-green);
        box-shadow: var(--shadow-neon);
    }
    
    .notification-error {
        background: #ff4444;
        border: 1px solid #ff6666;
        box-shadow: 0 0 10px rgba(255, 68, 68, 0.3);
    }
    
    .notification-info {
        background: #4444ff;
        border: 1px solid #6666ff;
        box-shadow: 0 0 10px rgba(68, 68, 255, 0.3);
    }
    
    .calendar-event {
        background: var(--primary-green);
        color: var(--black);
        padding: 5px;
        margin: 2px 0;
        border-radius: 3px;
        font-size: 0.8rem;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet); 