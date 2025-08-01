# Mozilla Club Landing Page

A responsive, modern landing page inspired by Mozilla's design principles, featuring a dark green theme with neon outlines and black elements. Built with HTML, CSS, and JavaScript.

## 🎨 Features

### Design & Theme
- **Dark Green Theme**: Primary color scheme with neon green (#00ff41) accents
- **Neon Outlines**: Glowing borders and shadows throughout the interface
- **Black Background**: Deep black (#000000) base with various gray tones
- **Mozilla-Inspired**: Clean, minimalist design following Mozilla's aesthetic
- **Responsive Design**: Fully responsive across all device sizes

### Sections
1. **Hero Section**: Animated floating elements and compelling call-to-action
2. **About Us**: Mission statement with community statistics
3. **Features**: Six key offerings with icons and descriptions
4. **Success Stories**: Testimonials from community members
5. **Events**: Interactive event calendar with filtering and RSVP system
6. **Team**: Team member profiles with social links
7. **Contact**: Contact form and information

### Interactive Features
- **Sticky Navigation**: Fixed navbar with smooth scrolling
- **Dark Mode Toggle**: Theme switcher with localStorage persistence
- **Event Calendar**: Interactive calendar view with event filtering
- **RSVP System**: Modal-based RSVP functionality for events
- **Contact Form**: Functional contact form with validation
- **Mobile Menu**: Responsive hamburger menu for mobile devices
- **Smooth Animations**: Scroll-triggered animations and hover effects

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. The website will load with all features functional

### File Structure
```
moz/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## 🎯 Key Features Explained

### Event Calendar System
- **List View**: Grid layout showing event cards with details
- **Calendar View**: Interactive monthly calendar with event indicators
- **Filtering**: Filter events by type (workshop, hackathon, meetup)
- **RSVP Modal**: Popup form for event registration

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive grid layouts
- **Desktop Experience**: Full-featured desktop interface
- **Touch-Friendly**: Optimized for touch interactions

### Performance Features
- **Smooth Scrolling**: CSS-based smooth scroll behavior
- **Lazy Loading**: Intersection Observer for animations
- **Optimized Assets**: Minimal external dependencies
- **Fast Loading**: Efficient CSS and JavaScript

## 🎨 Customization

### Colors
The theme uses CSS custom properties for easy customization:

```css
:root {
    --primary-green: #00ff41;
    --dark-green: #0a1a0a;
    --neon-green: #00ff88;
    --black: #000000;
    /* ... more variables */
}
```

### Adding Events
To add new events, modify the `events` array in `script.js`:

```javascript
const events = [
    {
        id: 7,
        title: "New Event Title",
        description: "Event description",
        date: "2025-01-25",
        time: "2:00 PM - 4:00 PM",
        location: "Event Location",
        type: "workshop",
        icon: "fas fa-icon-name",
        attendees: 0,
        maxAttendees: 30
    }
];
```

### Modifying Content
- **HTML**: Edit `index.html` for content changes
- **Styling**: Modify `styles.css` for design changes
- **Functionality**: Update `script.js` for behavior changes

## 📱 Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Grid, Flexbox, and Custom Properties
- **JavaScript (ES6+)**: Modern JavaScript features
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family

## 🎭 Design Principles

### Mozilla-Inspired Elements
- **Open Source Ethos**: Community-focused messaging
- **Privacy-First**: Emphasis on digital rights and security
- **Accessibility**: Inclusive design principles
- **Transparency**: Clear, honest communication

### Visual Design
- **Neon Aesthetics**: Cyberpunk-inspired glowing elements
- **Dark Theme**: Easy on the eyes with high contrast
- **Clean Typography**: Inter font for readability
- **Consistent Spacing**: Grid-based layout system

## 🔧 Development

### Local Development
1. Clone the repository
2. Open `index.html` in your browser
3. Use browser dev tools for testing responsive design
4. Modify files and refresh to see changes

### Testing
- Test on multiple devices and screen sizes
- Verify all interactive features work
- Check form submissions (currently simulated)
- Test dark mode toggle functionality

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ for the open web community** 