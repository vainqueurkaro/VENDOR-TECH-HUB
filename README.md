# VENDOR TECH | HUB

An Embedded Systems & IoT Education Platform

## Features

- 📚 Professional courses in embedded systems, IoT, and robotics
- 🚀 Industrial projects for download
- 👥 User authentication and registration
- 💰 Flexible pricing plans
- 🌙 Dark/Light mode support
- 📱 Fully responsive design
- ⚡ Fast and interactive UI

## Project Structure

```
vendor-tech-hub/
├── index.html                 # Main HTML file
├── server.js                  # Express.js server
├── package.json              # Node dependencies
├── .env.example              # Environment variables template
├── README.md                 # This file
├── courses/                  # Course content folder
│   └── L3, L4, l5           # Course levels
├── project/                  # Project files
│   ├── Library/             # Project library
│   ├── schetch/             # Project sketches
│   └── projectimage/        # Project images
└── asset/                    # Static assets
    ├── styles.css           # Stylesheet
    ├── script.js            # JavaScript functionality
    ├── course/              # Course assets
    ├── project/             # Project assets
    └── library/             # Library assets
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vainqueurkaro/VENDOR-TECH-HUB.git
   cd VENDOR-TECH-HUB
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the server**
   ```bash
   npm start
   # Or for development with auto-reload
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5000
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/check` - Check authentication status

### Courses
- `GET /api/courses` - Get all courses

### Projects
- `GET /api/projects` - Get all projects

## Database Setup (MongoDB)

1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGODB_URI` in `.env`
3. Create models in `/models` folder (coming soon)

## Features To Implement

- [ ] User authentication with password hashing
- [ ] MongoDB database integration
- [ ] Course enrollment system
- [ ] Project download functionality
- [ ] User dashboard
- [ ] Payment integration (Stripe/PayPal)
- [ ] Email notifications
- [ ] Admin panel
- [ ] Search functionality
- [ ] User reviews and ratings

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (configured, not yet integrated)
- **Authentication**: Express-session, bcryptjs
- **Security**: Helmet, CORS
- **UI**: Responsive design with animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Scroll animations with Intersection Observer
- Smooth page transitions
- Optimized CSS with variables
- Mobile hamburger menu
- Back-to-top button
- Counter animations

## Deployment

Deploy to Heroku, Vercel, or AWS:

```bash
# Heroku
heroku create vendor-tech-hub
git push heroku main

# Environment variables
heroku config:set SESSION_SECRET=your_secret
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License

## Contact

**VENDOR TECH | HUB**
- Email: info@vendortech.com
- Website: https://vendortech.com
- GitHub: https://github.com/vainqueurkaro/VENDOR-TECH-HUB

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact us directly.

---

**© 2026 VENDOR TECH | HUB — All Rights Reserved**
