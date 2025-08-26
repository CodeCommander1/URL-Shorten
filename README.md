# MERN Stack URL Shortener

A full-stack URL shortener application built with MongoDB, Express.js, React, and Node.js. Features a clean, modern interface with real-time analytics and an admin dashboard.

## Features

- **URL Shortening**: Convert long URLs into short, shareable links
- **Click Tracking**: Monitor click counts for each shortened URL
- **Admin Dashboard**: View all URLs with analytics and statistics
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Rate Limiting**: Prevents abuse with intelligent rate limiting
- **Security**: Built with security best practices and input validation
- **Modern UI**: Clean, professional interface with smooth animations

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## Project Structure

```
url-shortener-mern/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── ...
│   └── package.json
├── server/                 # Express backend
│   ├── config/            # Database configuration
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Utility functions
│   └── package.json
└── package.json           # Root package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd url-shortener-mern
```

### 2. Install dependencies
```bash
npm run install-deps
```

### 3. Environment Setup

Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urlshortener
NODE_ENV=development
BASE_URL=http://localhost:5000
```

Create a `.env` file in the `client/` directory:
```env
VITE_API_URL=http://localhost:5000
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB installation
mongod
```

### 5. Run the application
```bash
# Development mode (runs both client and server)
npm run dev

# Or run separately:
npm run server  # Backend only
npm run client  # Frontend only
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

### URL Shortening
- `POST /api/shorten` - Create a shortened URL
- `GET /api/urls` - Get all URLs (admin)
- `GET /:shortCode` - Redirect to original URL

### Health Check
- `GET /health` - Server health status

## Usage

### Shortening URLs
1. Visit the homepage
2. Enter a long URL in the form
3. Click "Shorten URL"
4. Copy and share your shortened URL

### Admin Dashboard
1. Navigate to `/admin`
2. View statistics and all shortened URLs
3. Monitor click counts and creation dates
4. Copy or open URLs directly from the dashboard

## Production Deployment

### Backend Deployment
1. Set production environment variables
2. Update CORS origins for your domain
3. Use a production MongoDB instance
4. Deploy to your preferred platform (Heroku, DigitalOcean, AWS, etc.)

### Frontend Deployment
1. Update `VITE_API_URL` to your production API URL
2. Build the application: `npm run build`
3. Deploy the `dist/` folder to your hosting service

## Security Features

- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Validates and sanitizes URLs
- **CORS Protection**: Configured for specific origins
- **Helmet**: Adds security headers
- **MongoDB Injection Protection**: Uses Mongoose for safe queries

## Performance Optimizations

- **Database Indexing**: Optimized queries with proper indexes
- **Code Splitting**: Frontend chunks for better loading
- **Caching**: Browser caching for static assets
- **Compression**: Gzip compression for responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.