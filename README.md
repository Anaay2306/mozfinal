# Mozilla Club - Full-Stack Web Application

A modern, responsive web application for digital communities with user authentication, event management, and interactive features.

## Features

- 🔐 **User Authentication**: Register, login, and profile management
- 🌙 **Dark/Light Mode**: Toggle between themes with persistent preferences
- 📅 **Event Management**: View, filter, and RSVP to events
- 📱 **Responsive Design**: Works on all devices
- 🎨 **Modern UI**: Beautiful animations and interactions
- 🔒 **Secure Backend**: JWT authentication and SQLite database
- 📊 **Real-time Data**: Live event updates and user interactions

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Responsive design with CSS Grid and Flexbox
- Modern animations and transitions
- Font Awesome icons

### Backend
- Node.js with Express.js
- SQLite database
- JWT authentication
- bcryptjs for password hashing
- CORS and security middleware

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd moz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the config file
   cp config.env .env
   
   # Edit .env file with your settings
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### User Registration
1. Click the "Register" button in the navigation
2. Fill in your details (username, email, password)
3. Submit the form to create your account

### User Login
1. Click the "Login" button in the navigation
2. Enter your username/email and password
3. Access your personalized dashboard

### Theme Switching
- Click the moon/sun icon in the navigation to toggle between dark and light modes
- Your preference is saved and persists across sessions

### Event Management
- Browse events in the Events section
- Filter events by type (workshop, meetup, hackathon)
- Switch between list and calendar views
- RSVP to events you're interested in

### Contact Form
- Use the contact form to send messages to the team
- All form submissions are stored in the database

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/profile` - Get user profile (authenticated)
- `PUT /api/profile` - Update user profile (authenticated)

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get specific event

### RSVP
- `POST /api/rsvp` - Create RSVP for an event

### Contact
- `POST /api/contact` - Submit contact form

## Database Schema

### Users Table
- `id` (PRIMARY KEY)
- `username` (UNIQUE)
- `email` (UNIQUE)
- `password` (hashed)
- `full_name`
- `bio`
- `avatar_url`
- `theme_preference`
- `created_at`
- `updated_at`

### Events Table
- `id` (PRIMARY KEY)
- `title`
- `description`
- `date`
- `time`
- `location`
- `type`
- `icon`
- `max_attendees`
- `created_at`

### RSVPs Table
- `id` (PRIMARY KEY)
- `user_id` (FOREIGN KEY)
- `event_id` (FOREIGN KEY)
- `name`
- `email`
- `dietary_requirements`
- `notes`
- `created_at`

### Contact Messages Table
- `id` (PRIMARY KEY)
- `name`
- `email`
- `subject`
- `message`
- `created_at`

## Deployment

### Heroku
1. Create a Heroku account and install Heroku CLI
2. Initialize git repository (if not already done)
3. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```
4. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your-production-secret-key
   heroku config:set NODE_ENV=production
   ```
5. Deploy:
   ```bash
   git push heroku main
   ```

### Vercel
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Deploy:
   ```bash
   vercel
   ```

### Railway
1. Connect your GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on push to main branch

## Development

### Project Structure
```
moz/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── package.json
├── server.js
├── package.json
├── config.env
├── database.sqlite
└── README.md
```

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run build` - Install frontend dependencies

### Database Management
The SQLite database is automatically created when you first run the application. The database file (`database.sqlite`) will be created in the root directory.

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Rate limiting
- Input validation
- SQL injection prevention
- XSS protection with helmet

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email hello@mozillaclub.org or create an issue in the repository.

---

Built with ❤️ for the open web community 