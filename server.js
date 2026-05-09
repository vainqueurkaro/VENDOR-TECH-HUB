const express = require('express');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session Configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Static files
app.use(express.static('./'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// API Routes for Authentication
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required' 
    });
  }

  // TODO: Hash password and save to database
  // TODO: Check if email already exists
  
  // Mock response
  res.json({
    success: true,
    message: 'Registration successful! Please log in.',
    user: { name, email }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and password required' 
    });
  }

  // TODO: Verify email and password against database
  
  // Mock response
  req.session.userId = 'mock-user-id';
  req.session.email = email;
  
  res.json({
    success: true,
    message: 'Login successful!',
    user: { email }
  });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy();
  res.json({ 
    success: true, 
    message: 'Logged out successfully' 
  });
});

app.get('/api/auth/check', (req, res) => {
  if (req.session.userId) {
    res.json({ 
      authenticated: true, 
      email: req.session.email 
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Course API Routes
app.get('/api/courses', (req, res) => {
  // TODO: Fetch from database
  res.json({
    success: true,
    courses: [
      {
        id: 1,
        title: 'Embedded C Programming',
        description: 'Learn memory handling and microcontroller programming',
        price: 49,
        level: 'Beginner'
      },
      {
        id: 2,
        title: 'IoT System Design',
        description: 'Build connected smart systems using ESP32',
        price: 79,
        level: 'Intermediate'
      },
      {
        id: 3,
        title: 'Automation & Robotics',
        description: 'Design automation systems with Arduino and PLC',
        price: 99,
        level: 'Advanced'
      }
    ]
  });
});

// Project API Routes
app.get('/api/projects', (req, res) => {
  // TODO: Fetch from database
  res.json({
    success: true,
    projects: [
      {
        id: 1,
        title: 'Smart Home Automation',
        description: 'ESP32-based home automation with remote monitoring',
        category: 'IoT'
      },
      {
        id: 2,
        title: 'RFID Security System',
        description: 'Secure RFID access system with servo motors',
        category: 'Security'
      },
      {
        id: 3,
        title: 'Autonomous Robot Platform',
        description: 'Obstacle detection robot with autonomous navigation',
        category: 'Robotics'
      }
    ]
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error' 
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
