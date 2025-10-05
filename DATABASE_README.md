# Ceylon Car Sale - Complete Database System

A modern car dealership website with full database integration and admin panel.

## 🚀 Features

### Frontend
- ✅ Modern, responsive design
- ✅ Stylish car details modal
- ✅ Real-time car filtering and search
- ✅ Contact form integration
- ✅ Test drive requests

### Backend & Database
- ✅ SQLite database with full CRUD operations
- ✅ RESTful API endpoints
- ✅ JWT authentication for admin
- ✅ Data validation and security
- ✅ Rate limiting and security headers

### Admin Panel
- ✅ Complete car management (Add, Edit, Delete)
- ✅ Contact message management
- ✅ Test drive request tracking
- ✅ Dashboard with statistics
- ✅ Secure authentication

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Database
```bash
npm run init-db
```

This will create:
- `cars.db` - SQLite database
- Sample car data
- Default admin user

### 3. Start Server
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## 🔑 Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`
- **Email:** `admin@ceyloncarsale.com`

## 🌐 Access Points

- **Main Website:** http://localhost:3000
- **Admin Panel:** http://localhost:3000/admin
- **API Base:** http://localhost:3000/api

## 📊 Database Schema

### Cars Table
- `id` - Primary key
- `brand` - Car brand (Toyota, Honda, etc.)
- `model` - Car model
- `year` - Manufacturing year
- `type` - Vehicle type (Sedan, SUV, etc.)
- `price` - Price in LKR
- `mileage` - Current mileage
- `fuel` - Fuel type
- `transmission` - Transmission type
- `features` - JSON array of features
- `image` - Primary image URL
- `fallback_image` - Fallback image URL
- `color` - CSS gradient color
- `brand_color` - Brand color hex
- `status` - Available/Sold/Pending
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Admin Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email
- `password` - Hashed password
- `role` - User role
- `created_at` - Creation timestamp

### Contact Messages Table
- `id` - Primary key
- `name` - Customer name
- `email` - Customer email
- `phone` - Customer phone
- `interest` - Interest type
- `message` - Message content
- `car_id` - Related car ID (optional)
- `status` - Message status
- `created_at` - Creation timestamp

### Test Drive Requests Table
- `id` - Primary key
- `name` - Customer name
- `email` - Customer email
- `phone` - Customer phone
- `car_id` - Car ID
- `preferred_date` - Preferred date
- `preferred_time` - Preferred time
- `message` - Additional message
- `status` - Request status
- `created_at` - Creation timestamp

## 🔌 API Endpoints

### Public Endpoints
- `GET /api/cars` - Get all available cars
- `GET /api/cars/:id` - Get single car
- `POST /api/contact` - Submit contact form
- `POST /api/test-drive` - Submit test drive request

### Admin Endpoints (Requires Authentication)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/cars` - Get all cars (including sold)
- `POST /api/admin/cars` - Add new car
- `PUT /api/admin/cars/:id` - Update car
- `DELETE /api/admin/cars/:id` - Delete car
- `GET /api/admin/messages` - Get contact messages
- `GET /api/admin/test-drives` - Get test drive requests

## 🎨 Admin Panel Features

### Dashboard
- Total cars count
- New messages count
- Pending test drives count

### Car Management
- Add new cars with all details
- Edit existing cars
- Delete cars
- Upload images (URLs)
- Manage features list
- Set car status

### Message Management
- View all contact messages
- Filter by status
- See related car information

### Test Drive Management
- View test drive requests
- Track request status
- Customer contact information

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- CORS protection
- Security headers with Helmet
- SQL injection protection

## 📱 Responsive Design

- Mobile-first approach
- Responsive admin panel
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🚀 Deployment

### Environment Variables
```bash
PORT=3000
JWT_SECRET=your-secret-key-here
```

### Production Considerations
- Use PostgreSQL or MySQL instead of SQLite
- Set up proper SSL certificates
- Configure environment variables
- Set up database backups
- Use a process manager like PM2

## 🛠️ Customization

### Adding New Car Brands
1. Update the brand filter in `index.html`
2. Add brand colors in the admin panel
3. Update the database schema if needed

### Modifying Car Features
1. Features are stored as JSON arrays
2. Admin panel allows dynamic feature management
3. Frontend automatically displays all features

### Styling Changes
1. Modify `styles.css` for frontend styling
2. Update admin panel styles in `admin.html`
3. Customize color schemes and gradients

## 📞 Support

For issues or questions:
1. Check the console for error messages
2. Verify database initialization
3. Ensure all dependencies are installed
4. Check API endpoint responses

## 🔄 Updates

To update the system:
1. Stop the server
2. Run `npm install` for new dependencies
3. Run `npm run init-db` if schema changes
4. Restart the server

---

**Ceylon Car Sale** - Professional Car Dealership Management System
