# Ceylon Car Sale Website

A modern, responsive website for Ceylon Car Sale - a premium car dealership in Sri Lanka.

## Features

### 🚗 **Vehicle Inventory**
- Browse 12+ sample vehicles with detailed specifications
- Filter by brand, price range, and vehicle type
- Search functionality for quick vehicle discovery
- Detailed car information with features and pricing

### 📱 **Responsive Design**
- Mobile-first approach with hamburger menu
- Optimized for all screen sizes (desktop, tablet, mobile)
- Modern UI with smooth animations and transitions

### 🎨 **Modern Styling**
- Clean, professional design with Inter font
- Gradient backgrounds and modern color scheme
- Font Awesome icons for visual appeal
- Smooth scrolling and hover effects

### 📞 **Contact System**
- Contact form with validation
- Pre-filled messages for specific vehicles
- Multiple contact methods (phone, email, address)
- Business hours and location information

### ⚡ **Interactive Features**
- Dynamic car filtering and search
- Mobile-responsive navigation
- Form validation and submission feedback
- Scroll animations and visual effects

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and car data
└── README.md           # This documentation file
```

## Getting Started

1. **Open the website**: Simply open `index.html` in any modern web browser
2. **No server required**: The website works as a static site
3. **No dependencies**: All external resources are loaded via CDN

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding New Vehicles
Edit the `carInventory` array in `script.js`:

```javascript
{
    id: 13,
    brand: "Your Brand",
    model: "Your Model",
    year: 2024,
    type: "Sedan", // SUV, Hatchback, Van
    price: 5000000,
    mileage: "10,000 km",
    fuel: "Petrol", // Hybrid, Diesel
    transmission: "Manual", // CVT, Automatic
    features: ["Feature 1", "Feature 2"],
    image: "fas fa-car"
}
```

### Updating Contact Information
Edit the contact section in `index.html`:

```html
<div class="contact-item">
    <i class="fas fa-phone"></i>
    <div>
        <h3>Phone</h3>
        <p>+94 11 234 5678<br>+94 77 123 4567</p>
    </div>
</div>
```

### Changing Colors
Update the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --accent-color: #1e293b;
}
```

## Features Breakdown

### Navigation
- Fixed header with smooth scrolling
- Mobile hamburger menu
- Active link highlighting

### Hero Section
- Eye-catching gradient background
- Call-to-action buttons
- Animated car icon

### Vehicle Inventory
- Grid layout with hover effects
- Advanced filtering system
- Search functionality
- Detailed vehicle cards

### Services
- Service cards with icons
- Hover animations
- Professional presentation

### About Section
- Company information
- Statistics display
- Professional layout

### Contact Form
- Form validation
- Loading states
- Success/error messages
- Pre-filled vehicle inquiries

## Technical Details

### CSS Features
- CSS Grid and Flexbox layouts
- CSS animations and transitions
- Responsive breakpoints
- Modern CSS properties

### JavaScript Features
- ES6+ syntax
- DOM manipulation
- Event handling
- Form validation
- Local data management

### Performance
- Optimized images (using Font Awesome icons)
- Minimal external dependencies
- Efficient CSS and JavaScript
- Fast loading times

## Future Enhancements

- [ ] Backend integration for real data
- [ ] Image gallery for vehicles
- [ ] Online booking system
- [ ] Customer reviews section
- [ ] Newsletter subscription
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Vehicle comparison tool

## Support

For any questions or customization needs, please refer to the code comments or contact the development team.

---

**Ceylon Car Sale** - Your trusted partner for quality vehicles in Sri Lanka 🇱🇰
