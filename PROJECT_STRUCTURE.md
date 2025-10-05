# Ceylon Car Sale - Project Structure

## 📁 Standard File System Organization

```
ceylon-car-sale/
├── 📁 public/                 # Frontend files (served directly)
│   ├── index.html            # Main website
│   ├── styles.css            # Website styles
│   └── script.js             # Frontend JavaScript
│
├── 📁 admin/                 # Admin panel files
│   ├── admin.html            # Admin panel interface
│   └── admin.js              # Admin panel JavaScript
│
├── 📁 src/                   # Backend source code
│   └── server.js             # Main server file
│
├── 📁 database/              # Database files
│   ├── init-db.js            # Database initialization
│   └── cars.db               # SQLite database file
│
├── 📁 node_modules/          # Dependencies (auto-generated)
├── package.json              # Project configuration
├── package-lock.json         # Dependency lock file
├── setup.bat                 # Windows setup script
├── start-server.bat          # Windows server startup
├── README.md                 # Project documentation
├── DATABASE_README.md        # Database documentation
└── IMAGE_GUIDE.md            # Image management guide
```

## 🚀 How to Run

### Quick Start (Windows)
```bash
# Run the setup script
setup.bat

# Or start server directly
start-server.bat
```

### Manual Start
```bash
# Install dependencies
npm install

# Initialize database
npm run init-db

# Start server
npm start
```

## 🌐 Access Points

- **Main Website:** http://localhost:3000
- **Admin Panel:** http://localhost:3000/admin
- **API Base:** http://localhost:3000/api

## 🔑 Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`
- **Email:** `admin@ceyloncarsale.com`

## 📋 File Descriptions

### Frontend (`public/`)
- `index.html` - Main car dealership website
- `styles.css` - Modern CSS styling with responsive design
- `script.js` - Frontend JavaScript with API integration

### Admin Panel (`admin/`)
- `admin.html` - Complete admin interface
- `admin.js` - Admin panel functionality

### Backend (`src/`)
- `server.js` - Express.js server with API endpoints

### Database (`database/`)
- `init-db.js` - Database schema and sample data
- `cars.db` - SQLite database file

## 🔧 Configuration

### Environment Variables
```bash
PORT=3000
JWT_SECRET=your-secret-key-here
```

### Database Path
The database is located at: `database/cars.db`

### Static File Serving
- Frontend files served from: `public/`
- Admin files served from: `admin/`
- Admin panel accessible at: `/admin`

## 📊 Database Schema

### Tables
- `cars` - Car inventory
- `admin_users` - Admin authentication
- `contact_messages` - Customer inquiries
- `test_drive_requests` - Test drive bookings

## 🛠️ Development

### Adding New Features
1. Frontend changes: Edit files in `public/`
2. Backend changes: Edit files in `src/`
3. Admin changes: Edit files in `admin/`
4. Database changes: Edit files in `database/`

### File Organization Benefits
- ✅ **Clear separation** of concerns
- ✅ **Easy maintenance** and updates
- ✅ **Standard structure** for web applications
- ✅ **Scalable architecture**
- ✅ **Professional organization**

---

**Ceylon Car Sale** - Professional Car Dealership Management System
