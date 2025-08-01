// DOM Elements
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const themeToggle = document.getElementById('theme-toggle');
const eventsGrid = document.getElementById('events-grid');
const calendarContainer = document.getElementById('calendar-container');
const calendarViewBtn = document.getElementById('calendar-view-btn');
const calendarGrid = document.getElementById('calendar-grid');
const currentMonth = document.getElementById('current-month');
const prevMonth = document.getElementById('prev-month');
const nextMonth = document.getElementById('next-month');
const rsvpModal = document.getElementById('rsvp-modal');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const rsvpForm = document.getElementById('rsvp-form');
const contactForm = document.getElementById('contact-form');

// Sample Events Data
const events = [
    {
        id: 1,
        title: "Web Development Workshop",
        description: "Learn the fundamentals of HTML, CSS, and JavaScript in this hands-on workshop.",
        date: "2024-12-15",
        time: "10:00 AM - 2:00 PM",
        location: "Tech Hub, San Francisco",
        type: "workshop",
        icon: "fas fa-code",
        attendees: 25,
        maxAttendees: 30
    },
    {
        id: 2,
        title: "Privacy & Security Meetup",
        description: "Discuss digital privacy, online security, and protecting your data.",
        date: "2024-12-20",
        time: "6:00 PM - 8:00 PM",
        location: "Community Center",
        type: "meetup",
        icon: "fas fa-shield-alt",
        attendees: 15,
        maxAttendees: 40
    },
    {
        id: 3,
        title: "Open Source Hackathon",
        description: "24-hour hackathon focused on building open source tools for the community.",
        date: "2024-12-28",
        time: "9:00 AM - 9:00 AM (Next Day)",
        location: "Innovation Lab",
        type: "hackathon",
        icon: "fas fa-laptop-code",
        attendees: 45,
        maxAttendees: 50
    },
    {
        id: 4,
        title: "Digital Literacy Workshop",
        description: "Empowering seniors with essential digital skills and internet safety.",
        date: "2025-01-05",
        time: "2:00 PM - 4:00 PM",
        location: "Senior Center",
        type: "workshop",
        icon: "fas fa-graduation-cap",
        attendees: 12,
        maxAttendees: 20
    },
    {
        id: 5,
        title: "Community Networking Event",
        description: "Connect with fellow tech enthusiasts and industry professionals.",
        date: "2025-01-12",
        time: "7:00 PM - 9:00 PM",
        location: "Downtown Conference Center",
        type: "meetup",
        icon: "fas fa-users",
        attendees: 30,
        maxAttendees: 60
    },
    {
        id: 6,
        title: "AI Ethics Workshop",
        description: "Exploring the ethical implications of artificial intelligence and machine learning.",
        date: "2025-01-18",
        time: "1:00 PM - 5:00 PM",
        location: "University Campus",
        type: "workshop",
        icon: "fas fa-robot",
        attendees: 18,
        maxAttendees: 25
    }
];

// Calendar State
let currentDate = new Date();
let selectedMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTheme();
    initializeEvents();
    initializeCalendar();
    initializeForms();
    initializeScrollEffects();
});

// Navigation Functions
function initializeNavigation() {
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Sticky navbar on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

// Theme Toggle Functions
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', function() {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

// Events Functions
function initializeEvents() {
    renderEvents();
    initializeFilters();
    initializeCalendarView();
}

function renderEvents(filterType = 'all') {
    const filteredEvents = filterType === 'all' 
        ? events 
        : events.filter(event => event.type === filterType);

    eventsGrid.innerHTML = filteredEvents.map(event => `
        <div class="event-card" data-event-id="${event.id}">
            <div class="event-image">
                <i class="${event.icon}"></i>
            </div>
            <div class="event-content">
                <div class="event-date">${formatDate(event.date)} • ${event.time}</div>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
                <div class="event-meta">
                    <span class="event-location">
                        <i class="fas fa-map-marker-alt"></i> ${event.location}
                    </span>
                    <span class="event-type">${event.type}</span>
                </div>
                <div class="event-attendance">
                    <small>${event.attendees}/${event.maxAttendees} attendees</small>
                </div>
                <button class="rsvp-btn" onclick="openRSVPModal(${event.id})">
                    RSVP Now
                </button>
            </div>
        </div>
    `).join('');
}

function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterType = this.getAttribute('data-filter');
            renderEvents(filterType);
        });
    });
}

function initializeCalendarView() {
    calendarViewBtn.addEventListener('click', function() {
        const isCalendarVisible = calendarContainer.style.display !== 'none';
        
        if (isCalendarVisible) {
            calendarContainer.style.display = 'none';
            eventsGrid.style.display = 'grid';
            this.innerHTML = '<i class="fas fa-calendar-alt"></i> Calendar View';
        } else {
            calendarContainer.style.display = 'block';
            eventsGrid.style.display = 'none';
            this.innerHTML = '<i class="fas fa-list"></i> List View';
        }
    });
}

// Calendar Functions
function initializeCalendar() {
    renderCalendar();
    
    prevMonth.addEventListener('click', function() {
        selectedMonth.setMonth(selectedMonth.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonth.addEventListener('click', function() {
        selectedMonth.setMonth(selectedMonth.getMonth() + 1);
        renderCalendar();
    });
}

function renderCalendar() {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonth.textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    // Clear calendar grid
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Add calendar days
    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = date.getDate();
        
        // Check if it's today
        if (isToday(date)) {
            dayElement.classList.add('today');
        }
        
        // Check if it's from another month
        if (date.getMonth() !== month) {
            dayElement.classList.add('other-month');
        }
        
        // Check if there are events on this day
        const dateString = formatDateForCalendar(date);
        const dayEvents = events.filter(event => event.date === dateString);
        
        if (dayEvents.length > 0) {
            dayElement.classList.add('has-event');
            dayElement.addEventListener('click', () => showDayEvents(dayEvents));
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

function isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

function formatDateForCalendar(date) {
    return date.toISOString().split('T')[0];
}

function showDayEvents(dayEvents) {
    // Create a simple popup or modal to show events for the selected day
    const eventList = dayEvents.map(event => 
        `<div class="calendar-event-item">
            <strong>${event.title}</strong><br>
            <small>${event.time} • ${event.location}</small>
        </div>`
    ).join('');
    
    alert(`Events on this day:\n\n${eventList}`);
}

// RSVP Modal Functions
function openRSVPModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    document.getElementById('modal-event-title').textContent = event.title;
    rsvpModal.style.display = 'block';
    
    // Reset form
    rsvpForm.reset();
}

function closeRSVPModal() {
    rsvpModal.style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === rsvpModal) {
        closeRSVPModal();
    }
});

modalClose.addEventListener('click', closeRSVPModal);
modalCancel.addEventListener('click', closeRSVPModal);

// Form Functions
function initializeForms() {
    // RSVP Form
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const rsvpData = {
            name: formData.get('name'),
            email: formData.get('email'),
            dietary: formData.get('dietary'),
            notes: formData.get('notes'),
            eventId: getCurrentEventId()
        };
        
        // Simulate form submission
        console.log('RSVP submitted:', rsvpData);
        
        // Show success message
        alert('Thank you for your RSVP! We\'ll send you a confirmation email shortly.');
        
        closeRSVPModal();
    });
    
    // Contact Form
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const contactData = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Simulate form submission
        console.log('Contact form submitted:', contactData);
        
        // Show success message
        alert('Thank you for your message! We\'ll get back to you soon.');
        
        // Reset form
        this.reset();
    });
}

function getCurrentEventId() {
    // This would be set when opening the modal
    // For now, return a default value
    return 1;
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
}

// Scroll Effects
function initializeScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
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
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .feature-card, .story-card, .team-member, .event-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .navbar.scrolled {
        background: rgba(0, 0, 0, 0.98);
        box-shadow: 0 2px 20px rgba(0, 255, 65, 0.2);
    }
    
    .calendar-day-header {
        text-align: center;
        font-weight: 600;
        color: var(--primary-green);
        padding: 10px;
        text-shadow: var(--shadow-neon);
    }
    
    .calendar-event-item {
        background: var(--medium-gray);
        padding: 10px;
        margin: 5px 0;
        border-radius: 8px;
        border: var(--border-neon);
    }
`;
document.head.appendChild(style);

// Initialize animations on page load
window.addEventListener('load', function() {
    setTimeout(() => {
        document.querySelectorAll('.feature-card, .story-card, .team-member, .event-card').forEach(el => {
            el.classList.add('animate-in');
        });
    }, 100);
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add CSS for loading state
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--black);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: '';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 50px;
        height: 50px;
        border: 3px solid var(--primary-green);
        border-top: 3px solid transparent;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        z-index: 10000;
    }
    
    @keyframes spin {
        0% { transform: translate(-50%, -50%) rotate(0deg); }
        100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
`;
document.head.appendChild(loadingStyle); 