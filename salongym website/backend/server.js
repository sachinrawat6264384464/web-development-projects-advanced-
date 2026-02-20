const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database Initialization
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to SQLite database');
        initializeSchema();
        createAdminUser();
        seedData();
    }
});

function seedData() {
    db.get(`SELECT COUNT(*) as total FROM plans`, [], (err, row) => {
        if (row && row.total === 0) {
            db.run(`INSERT INTO plans (name, duration, price, description) VALUES 
        ('Basic Gym', 'Monthly', 1000, 'Basic gym access'),
        ('Premium Gym', 'Quarterly', 2500, 'Full gym + spa access'),
        ('VIP Salon', 'Monthly', 5000, 'Unlimited haircuts and treatments')`);
            console.log('Sample plans seeded');
        }
    });
}

async function createAdminUser() {
    const adminEmail = 'admin@test.com';
    const adminPass = 'admin123';

    db.get(`SELECT * FROM users WHERE email = ?`, [adminEmail], async (err, row) => {
        if (!row) {
            const hashedPassword = await bcrypt.hash(adminPass, 10);
            db.run(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
                ['Admin', adminEmail, hashedPassword, 'admin']);
            console.log('Admin user created');
        }
    });
}

function initializeSchema() {
    db.serialize(() => {
        // Users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT CHECK(role IN ('admin', 'staff', 'customer')) NOT NULL,
      phone TEXT
    )`);

        // Plans table
        db.run(`CREATE TABLE IF NOT EXISTS plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      duration TEXT NOT NULL, -- Monthly, Quarterly, Yearly
      price REAL NOT NULL,
      description TEXT
    )`);

        // Memberships table
        db.run(`CREATE TABLE IF NOT EXISTS memberships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      plan_id INTEGER NOT NULL,
      start_date DATE NOT NULL,
      expiry_date DATE NOT NULL,
      status TEXT DEFAULT 'active',
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (plan_id) REFERENCES plans (id)
    )`);

        // Appointments table
        db.run(`CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      staff_id INTEGER,
      service_name TEXT NOT NULL,
      appointment_date DATE NOT NULL,
      time_slot TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      FOREIGN KEY (customer_id) REFERENCES users (id),
      FOREIGN KEY (staff_id) REFERENCES users (id)
    )`);

        // Payments table
        db.run(`CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      payment_mode TEXT NOT NULL,
      invoice_number TEXT UNIQUE NOT NULL,
      payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'completed',
      FOREIGN KEY (user_id) REFERENCES users (id)
    )`);

        console.log('Database schema initialized');
    });
}

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/plans', require('./routes/plans'));
app.use('/api/memberships', require('./routes/memberships'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/reports', require('./routes/reports'));

app.get('/', (req, res) => {
    res.send('Salon & Gym Management API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
