# Node.js with MySQL Database

A scalable Node.js application using Express and MySQL.

## Project Structure

```
src/
├── app.js              # Main application entry point
├── config/
│   └── database.js     # Database connection configuration
├── controllers/        # Request handlers
├── models/             # Database models and queries
├── routes/             # API route definitions
├── middleware/         # Custom middleware
└── utils/              # Utility functions
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=your_user
   DB_PASSWORD=your_password
   DB_NAME=your_database
   SERVER_PORT=3000
   ```

3. Run the application:
   ```bash
   npm start
   ```

   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

## Features

- Express.js server
- MySQL database integration
- Environment variable configuration
- Modular architecture for scalability