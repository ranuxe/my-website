const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'ceylon-car-sale-secret-key-2024';

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/admin', express.static(path.join(__dirname, '..', 'admin')));

// Database connection
const dbPath = path.join(__dirname, '..', 'database', 'cars.db');
const db = new sqlite3.Database(dbPath);

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// API Routes

// Get all cars
app.get('/api/cars', (req, res) => {
    const { brand, type, minPrice, maxPrice, search } = req.query;
    
    let query = 'SELECT * FROM cars WHERE status = "available"';
    const params = [];

    if (brand && brand !== 'all') {
        query += ' AND brand = ?';
        params.push(brand);
    }

    if (type && type !== 'all') {
        query += ' AND type = ?';
        params.push(type);
    }

    if (minPrice) {
        query += ' AND price >= ?';
        params.push(parseInt(minPrice));
    }

    if (maxPrice) {
        query += ' AND price <= ?';
        params.push(parseInt(maxPrice));
    }

    if (search) {
        query += ' AND (brand LIKE ? OR model LIKE ? OR features LIKE ?)';
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC';

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        // Parse features JSON for each car
        const cars = rows.map(car => ({
            ...car,
            features: JSON.parse(car.features)
        }));

        res.json(cars);
    });
});

// Get single car
app.get('/api/cars/:id', (req, res) => {
    const { id } = req.params;
    
    db.get('SELECT * FROM cars WHERE id = ? AND status = "available"', [id], (err, row) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!row) {
            return res.status(404).json({ error: 'Car not found' });
        }

        const car = {
            ...row,
            features: JSON.parse(row.features)
        };

        res.json(car);
    });
});

// Admin login
app.post('/api/admin/login', [
    body('username').notEmpty().trim(),
    body('password').isLength({ min: 6 })
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    db.get('SELECT * FROM admin_users WHERE username = ?', [username], (err, user) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    });
});

// Admin routes (protected)
app.use('/api/admin', authenticateToken);

// Get all cars (admin)
app.get('/api/admin/cars', (req, res) => {
    db.all('SELECT * FROM cars ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        const cars = rows.map(car => ({
            ...car,
            features: JSON.parse(car.features)
        }));

        res.json(cars);
    });
});

// Add new car
app.post('/api/admin/cars', [
    body('brand').notEmpty().trim(),
    body('model').notEmpty().trim(),
    body('year').isInt({ min: 1990, max: 2030 }),
    body('type').notEmpty().trim(),
    body('price').isInt({ min: 0 }),
    body('mileage').notEmpty().trim(),
    body('fuel').notEmpty().trim(),
    body('transmission').notEmpty().trim(),
    body('features').isArray(),
    body('image').isURL(),
    body('fallback_image').isURL()
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const {
        brand, model, year, type, price, mileage, fuel, transmission,
        features, image, fallback_image, color, brand_color
    } = req.body;

    const stmt = db.prepare(`
        INSERT INTO cars (brand, model, year, type, price, mileage, fuel, transmission, features, image, fallback_image, color, brand_color)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run([
        brand, model, year, type, price, mileage, fuel, transmission,
        JSON.stringify(features), image, fallback_image, color || '', brand_color || ''
    ], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.status(201).json({
            message: 'Car added successfully',
            id: this.lastID
        });
    });

    stmt.finalize();
});

// Update car
app.put('/api/admin/cars/:id', [
    body('brand').notEmpty().trim(),
    body('model').notEmpty().trim(),
    body('year').isInt({ min: 1990, max: 2030 }),
    body('type').notEmpty().trim(),
    body('price').isInt({ min: 0 }),
    body('mileage').notEmpty().trim(),
    body('fuel').notEmpty().trim(),
    body('transmission').notEmpty().trim(),
    body('features').isArray(),
    body('image').isURL(),
    body('fallback_image').isURL()
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const {
        brand, model, year, type, price, mileage, fuel, transmission,
        features, image, fallback_image, color, brand_color, status
    } = req.body;

    const stmt = db.prepare(`
        UPDATE cars SET 
        brand = ?, model = ?, year = ?, type = ?, price = ?, mileage = ?, 
        fuel = ?, transmission = ?, features = ?, image = ?, fallback_image = ?, 
        color = ?, brand_color = ?, status = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `);

    stmt.run([
        brand, model, year, type, price, mileage, fuel, transmission,
        JSON.stringify(features), image, fallback_image, color || '', brand_color || '', status || 'available', id
    ], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: 'Car not found' });
        }

        res.json({ message: 'Car updated successfully' });
    });

    stmt.finalize();
});

// Delete car
app.delete('/api/admin/cars/:id', (req, res) => {
    const { id } = req.params;

    db.run('DELETE FROM cars WHERE id = ?', [id], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: 'Car not found' });
        }

        res.json({ message: 'Car deleted successfully' });
    });
});

// Submit contact form
app.post('/api/contact', [
    body('name').notEmpty().trim(),
    body('email').isEmail(),
    body('message').notEmpty().trim(),
    body('interest').notEmpty().trim()
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, interest, message, carId } = req.body;

    const stmt = db.prepare(`
        INSERT INTO contact_messages (name, email, phone, interest, message, car_id)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run([name, email, phone || null, interest, message, carId || null], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.status(201).json({ message: 'Message sent successfully' });
    });

    stmt.finalize();
});

// Submit test drive request
app.post('/api/test-drive', [
    body('name').notEmpty().trim(),
    body('email').isEmail(),
    body('phone').notEmpty().trim(),
    body('carId').isInt()
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, carId, preferredDate, preferredTime, message } = req.body;

    const stmt = db.prepare(`
        INSERT INTO test_drive_requests (name, email, phone, car_id, preferred_date, preferred_time, message)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run([name, email, phone, carId, preferredDate || null, preferredTime || null, message || null], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.status(201).json({ message: 'Test drive request submitted successfully' });
    });

    stmt.finalize();
});

// Get contact messages (admin)
app.get('/api/admin/messages', (req, res) => {
    db.all(`
        SELECT cm.*, c.brand, c.model, c.year 
        FROM contact_messages cm 
        LEFT JOIN cars c ON cm.car_id = c.id 
        ORDER BY cm.created_at DESC
    `, (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.json(rows);
    });
});

// Get test drive requests (admin)
app.get('/api/admin/test-drives', (req, res) => {
    db.all(`
        SELECT tdr.*, c.brand, c.model, c.year 
        FROM test_drive_requests tdr 
        LEFT JOIN cars c ON tdr.car_id = c.id 
        ORDER BY tdr.created_at DESC
    `, (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.json(rows);
    });
});

// Serve admin panel
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'admin', 'admin.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚗 Ceylon Car Sale Server running on port ${PORT}`);
    console.log(`📊 Database: cars.db`);
    console.log(`🔗 API: http://localhost:${PORT}/api`);
    console.log(`👤 Admin Panel: http://localhost:${PORT}/admin`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('✅ Database connection closed');
        }
        process.exit(0);
    });
});
