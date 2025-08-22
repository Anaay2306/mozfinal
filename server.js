const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Database initialization
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        full_name TEXT,
        bio TEXT,
        avatar_url TEXT,
        theme_preference TEXT DEFAULT 'dark',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating users table:', err);
        } else {
            console.log('Users table ready.');
        }
    });

    // Events table
    db.run(`CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        date TEXT NOT NULL,
        time TEXT,
        location TEXT,
        type TEXT,
        icon TEXT,
        max_attendees INTEGER DEFAULT 50,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating events table:', err);
        } else {
            console.log('Events table ready.');
            // Insert sample events after table is created
            insertSampleEvents();
        }
    });

    // RSVPs table
    db.run(`CREATE TABLE IF NOT EXISTS rsvps (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        event_id INTEGER,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        dietary_requirements TEXT,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (event_id) REFERENCES events (id)
    )`, (err) => {
        if (err) {
            console.error('Error creating rsvps table:', err);
        } else {
            console.log('RSVPs table ready.');
        }
    });

    // Contact messages table
    db.run(`CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating contact_messages table:', err);
        } else {
            console.log('Contact messages table ready.');
        }
    });

    // Calendar events table for better calendar functionality
    db.run(`CREATE TABLE IF NOT EXISTS calendar_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        start_date TEXT NOT NULL,
        end_date TEXT,
        start_time TEXT,
        end_time TEXT,
        location TEXT,
        type TEXT DEFAULT 'event',
        color TEXT DEFAULT '#007bff',
        is_all_day BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating calendar_events table:', err);
        } else {
            console.log('Calendar events table ready.');
            // Insert sample calendar events
            insertSampleCalendarEvents();
        }
    });
}

// Insert sample events function
function insertSampleEvents() {
    const sampleEvents = [
        {
            title: "Web Development Workshop",
            description: "Learn the fundamentals of HTML, CSS, and JavaScript in this hands-on workshop.",
            date: "2024-12-15",
            time: "10:00 AM - 2:00 PM",
            location: "Tech Hub, San Francisco",
            type: "workshop",
            icon: "fas fa-code"
        },
        {
            title: "Privacy & Security Meetup",
            description: "Discuss digital privacy, online security, and protecting your data.",
            date: "2024-12-20",
            time: "6:00 PM - 8:00 PM",
            location: "Community Center",
            type: "meetup",
            icon: "fas fa-shield-alt"
        },
        {
            title: "Open Source Hackathon",
            description: "24-hour hackathon focused on building open source tools for the community.",
            date: "2024-12-28",
            time: "9:00 AM - 9:00 AM (Next Day)",
            location: "Innovation Lab",
            type: "hackathon",
            icon: "fas fa-laptop-code"
        }
    ];

    db.get("SELECT COUNT(*) as count FROM events", (err, row) => {
        if (err) {
            console.error('Error checking events:', err);
        } else if (row.count === 0) {
            sampleEvents.forEach(event => {
                db.run(`INSERT INTO events (title, description, date, time, location, type, icon) 
                        VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [event.title, event.description, event.date, event.time, event.location, event.type, event.icon],
                    (err) => {
                        if (err) {
                            console.error('Error inserting event:', err);
                        }
                    });
            });
            console.log('Sample events inserted.');
        } else {
            console.log('Events table already has data.');
        }
    });
}

// Insert sample calendar events function
function insertSampleCalendarEvents() {
    const sampleCalendarEvents = [
        {
            title: "Team Meeting",
            description: "Weekly team sync to discuss ongoing projects and upcoming events.",
            start_date: "2024-12-16",
            end_date: "2024-12-16",
            start_time: "10:00 AM",
            end_time: "11:00 AM",
            location: "Conference Room A",
            type: "meeting",
            color: "#28a745"
        },
        {
            title: "Code Review Session",
            description: "Review and discuss recent code contributions from community members.",
            start_date: "2024-12-18",
            end_date: "2024-12-18",
            start_time: "2:00 PM",
            end_time: "4:00 PM",
            location: "Virtual",
            type: "review",
            color: "#17a2b8"
        },
        {
            title: "Community Outreach",
            description: "Visit local schools to promote our educational programs.",
            start_date: "2024-12-22",
            end_date: "2024-12-22",
            start_time: "9:00 AM",
            end_time: "3:00 PM",
            location: "Various Schools",
            type: "outreach",
            color: "#ffc107"
        },
        {
            title: "Holiday Break",
            description: "Office closed for holiday season.",
            start_date: "2024-12-24",
            end_date: "2024-12-26",
            start_time: null,
            end_time: null,
            location: "Office",
            type: "holiday",
            color: "#dc3545",
            is_all_day: 1
        }
    ];

    db.get("SELECT COUNT(*) as count FROM calendar_events", (err, row) => {
        if (err) {
            console.error('Error checking calendar events:', err);
        } else if (row.count === 0) {
            sampleCalendarEvents.forEach(event => {
                db.run(`INSERT INTO calendar_events (title, description, start_date, end_date, start_time, end_time, location, type, color, is_all_day) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    [event.title, event.description, event.start_date, event.end_date, event.start_time, event.end_time, event.location, event.type, event.color, event.is_all_day || 0],
                    (err) => {
                        if (err) {
                            console.error('Error inserting calendar event:', err);
                        }
                    });
            });
            console.log('Sample calendar events inserted.');
        } else {
            console.log('Calendar events table already has data.');
        }
    });
}

// JWT Secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
}

// API Routes

// User Registration
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password, full_name } = req.body;

        // Validate input
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Username, email, and password are required' });
        }

        // Check if user already exists
        db.get("SELECT id FROM users WHERE username = ? OR email = ?", [username, email], async (err, row) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            if (row) {
                return res.status(400).json({ error: 'Username or email already exists' });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insert new user
            db.run(`INSERT INTO users (username, email, password, full_name) VALUES (?, ?, ?, ?)`,
                [username, email, hashedPassword, full_name], function(err) {
                    if (err) {
                        return res.status(500).json({ error: 'Error creating user' });
                    }

                    // Generate JWT token
                    const token = jwt.sign({ id: this.lastID, username }, JWT_SECRET, { expiresIn: '24h' });

                    res.status(201).json({
                        message: 'User registered successfully',
                        token,
                        user: {
                            id: this.lastID,
                            username,
                            email,
                            full_name
                        }
                    });
                });
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// User Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    db.get("SELECT * FROM users WHERE username = ? OR email = ?", [username, username], async (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                full_name: user.full_name,
                theme_preference: user.theme_preference
            }
        });
    });
});

// Get user profile
app.get('/api/profile', authenticateToken, (req, res) => {
    db.get("SELECT id, username, email, full_name, bio, avatar_url, theme_preference FROM users WHERE id = ?", 
        [req.user.id], (err, user) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json(user);
        });
});

// Update user profile
app.put('/api/profile', authenticateToken, (req, res) => {
    const { full_name, bio, theme_preference } = req.body;
    
    db.run(`UPDATE users SET full_name = ?, bio = ?, theme_preference = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE id = ?`, [full_name, bio, theme_preference, req.user.id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error updating profile' });
        }
        res.json({ message: 'Profile updated successfully' });
    });
});

// Get all events
app.get('/api/events', (req, res) => {
    db.all("SELECT * FROM events ORDER BY date ASC", (err, events) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(events);
    });
});

// Get event by ID
app.get('/api/events/:id', (req, res) => {
    db.get("SELECT * FROM events WHERE id = ?", [req.params.id], (err, event) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!event) {
            return res.status(404).json({ error: 'Event not found' });
        }
        res.json(event);
    });
});

// Create RSVP
app.post('/api/rsvp', (req, res) => {
    const { event_id, name, email, dietary_requirements, notes } = req.body;
    const user_id = req.user ? req.user.id : null;

    if (!event_id || !name || !email) {
        return res.status(400).json({ error: 'Event ID, name, and email are required' });
    }

    db.run(`INSERT INTO rsvps (user_id, event_id, name, email, dietary_requirements, notes) 
            VALUES (?, ?, ?, ?, ?, ?)`,
        [user_id, event_id, name, email, dietary_requirements, notes], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Error creating RSVP' });
            }
            res.status(201).json({ message: 'RSVP created successfully', id: this.lastID });
        });
});

// Calendar API endpoints
// Get all calendar events
app.get('/api/calendar-events', (req, res) => {
    const { start_date, end_date, month, year } = req.query;
    let query = "SELECT * FROM calendar_events";
    let params = [];

    if (start_date && end_date) {
        query += " WHERE start_date BETWEEN ? AND ? OR end_date BETWEEN ? AND ?";
        params = [start_date, end_date, start_date, end_date];
    } else if (month && year) {
        query += " WHERE strftime('%m', start_date) = ? AND strftime('%Y', start_date) = ?";
        params = [month.padStart(2, '0'), year];
    }

    query += " ORDER BY start_date ASC, start_time ASC";

    db.all(query, params, (err, events) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(events);
    });
});

// Get calendar event by ID
app.get('/api/calendar-events/:id', (req, res) => {
    db.get("SELECT * FROM calendar_events WHERE id = ?", [req.params.id], (err, event) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!event) {
            return res.status(404).json({ error: 'Calendar event not found' });
        }
        res.json(event);
    });
});

// Create new calendar event
app.post('/api/calendar-events', authenticateToken, (req, res) => {
    const { title, description, start_date, end_date, start_time, end_time, location, type, color, is_all_day } = req.body;

    if (!title || !start_date) {
        return res.status(400).json({ error: 'Title and start date are required' });
    }

    db.run(`INSERT INTO calendar_events (title, description, start_date, end_date, start_time, end_time, location, type, color, is_all_day) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, description, start_date, end_date || start_date, start_time, end_time, location, type || 'event', color || '#007bff', is_all_day || 0], 
        function(err) {
            if (err) {
                return res.status(500).json({ error: 'Error creating calendar event' });
            }
            res.status(201).json({ message: 'Calendar event created successfully', id: this.lastID });
        });
});

// Update calendar event
app.put('/api/calendar-events/:id', authenticateToken, (req, res) => {
    const { title, description, start_date, end_date, start_time, end_time, location, type, color, is_all_day } = req.body;

    if (!title || !start_date) {
        return res.status(400).json({ error: 'Title and start date are required' });
    }

    db.run(`UPDATE calendar_events SET title = ?, description = ?, start_date = ?, end_date = ?, start_time = ?, end_time = ?, location = ?, type = ?, color = ?, is_all_day = ? WHERE id = ?`,
        [title, description, start_date, end_date || start_date, start_time, end_time, location, type || 'event', color || '#007bff', is_all_day || 0, req.params.id], 
        function(err) {
            if (err) {
                return res.status(500).json({ error: 'Error updating calendar event' });
            }
            res.json({ message: 'Calendar event updated successfully' });
        });
});

// Delete calendar event
app.delete('/api/calendar-events/:id', authenticateToken, (req, res) => {
    db.run("DELETE FROM calendar_events WHERE id = ?", [req.params.id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error deleting calendar event' });
        }
        res.json({ message: 'Calendar event deleted successfully' });
    });
});

// Submit contact form
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    db.run(`INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)`,
        [name, email, subject, message], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Error submitting message' });
            }
            res.status(201).json({ message: 'Message sent successfully' });
        });
});

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve index.html for all routes (SPA)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the application`);
}); 