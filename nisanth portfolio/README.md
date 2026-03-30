# Nishanth R - Portfolio Website

A professional portfolio website for Nishanth R, showcasing skills, projects, achievements, and certifications as a UI/UX Designer and Full Stack Web Developer.

## Features

### 🎨 Design & UI/UX
- **Modern Professional IT Theme** - Clean, corporate design with blue/grey color scheme
- **Dark Mode Toggle** - Switch between light and dark themes
- **Responsive Design** - Mobile-first approach with seamless breakpoints
- **Smooth Animations** - Fade-in effects, hover animations, and micro-interactions
- **Gradient Backgrounds** - Professional gradients for hero section and accents

### 🚀 Interactive Features
- **Sticky Navigation** - Fixed navbar with smooth scroll and active section highlighting
- **Project Filtering** - Filter projects by category (UI/UX, Full Stack, IoT)
- **Contact Form** - Functional contact form with validation
- **Back to Top Button** - Floating button for easy navigation
- **Typing Effect** - Animated hero title for engaging user experience
- **Parallax Scrolling** - Subtle parallax effect on hero section

### 📱 Sections
1. **Hero Section** - Professional introduction with stats cards
2. **About Me** - Professional bio and career objectives
3. **Education** - Timeline-style education history
4. **Skills** - Categorized skill display with modern chips
5. **Services** - Professional services offered
6. **Projects** - Portfolio with filtering and detailed information
7. **Achievements** - Academic and professional achievements
8. **Certifications** - Workshops, conferences, and technical certifications
9. **Contact** - Contact information and functional form
10. **Footer** - Quick links and social media

### 🛠 Technologies Used
- **HTML5** - Semantic markup for SEO and accessibility
- **CSS3** - Modern CSS with variables, Grid, Flexbox, and animations
- **JavaScript** - Vanilla JS for interactions and functionality
- **Font Awesome** - Professional icons throughout the site
- **Google Fonts** - Inter and Poppins for modern typography

## File Structure

```
nishanth-portfolio/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with CSS variables
├── script.js           # Interactive JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. The website will load and be fully functional

### Local Development (Optional)
For development with live reload:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Customization

### Personal Information
Update the following in `index.html`:
- Name and contact details
- Education information
- Project descriptions
- Achievement details
- Certification information

### Styling
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --secondary-color: #1e40af;  /* Darker variant */
    --accent-color: #3b82f6;     /* Lighter variant */
    /* ... other variables */
}
```

### Adding Projects
Add new project cards in the Projects section:
```html
<div class="project-card" data-category="uiux fullstack">
    <div class="project-image">
        <i class="fas fa-layer-group"></i>
    </div>
    <div class="project-content">
        <h3>Project Name</h3>
        <p class="project-role">Role: Your Role</p>
        <div class="project-tech">
            <span class="tech-tag">Technology</span>
        </div>
        <!-- ... rest of project content -->
    </div>
</div>
```

## Features Explained

### Theme System
- CSS variables for easy color customization
- Dark mode with localStorage persistence
- Smooth transitions between themes

### Navigation
- Smooth scroll to sections
- Active section highlighting
- Mobile-responsive hamburger menu
- Sticky navbar with backdrop blur

### Animations
- Intersection Observer for scroll animations
- CSS transitions for hover effects
- Typing effect for hero title
- Parallax scrolling on hero section

### Contact Form
- Form validation
- Success notifications
- Reset after submission
- Console logging for demonstration

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Performance

- **Optimized Images** - Placeholder icons instead of heavy images
- **Minified CSS** - Efficient CSS organization
- **Lazy Loading** - Intersection Observer for animations
- **Smooth Scrolling** - Hardware-accelerated animations

## SEO Features

- Semantic HTML5 structure
- Meta descriptions and titles
- Heading hierarchy (h1, h2, h3)
- Alt text for images
- Clean URL structure

## Future Enhancements

- [ ] Blog section
- [ ] Testimonials
- [ ] Live chat integration
- [ ] Google Analytics
- [ ] Sitemap generation
- [ ] PWA features

## Support

For questions or support regarding this portfolio website:
- Email: nishanthnishanth49592@gmail.com
- LinkedIn: [Nishanth R](https://www.linkedin.com/in/nishanth-r-752813248)
- GitHub: [Nishanth49592](https://github.com/Nishanth49592)

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Nishanth R**
