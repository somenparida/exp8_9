# Smart Agriculture Monitoring System

## Overview
The Smart Agriculture Monitoring System is a Node.js application designed to facilitate the monitoring of agricultural parameters through sensor data. This system allows users to register, log in, and manage their agricultural data effectively.

## Features
- User registration and login functionality
- Integration with MongoDB for data storage
- Sensor data management
- JWT-based authentication for secure access

## Technologies Used
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JSON Web Tokens (JWT)
- dotenv for environment variable management

## Project Structure
```
smart-agriculture-monitoring-system
├── src
│   ├── app.js                  # Entry point of the application
│   ├── config
│   │   └── db.js              # Database connection configuration
│   ├── controllers
│   │   └── authController.js   # Controller for authentication
│   ├── models
│   │   ├── user.model.js       # User model schema
│   │   └── sensor.model.js     # Sensor model schema
│   ├── routes
│   │   └── auth.routes.js      # Authentication routes
│   ├── middlewares
│   │   └── auth.middleware.js   # Authentication middleware
│   ├── services
│   │   └── auth.service.js      # Business logic for authentication
│   ├── validators
│   │   └── auth.validator.js     # Input validation for auth
│   └── utils
│       └── logger.js            # Logger utility
├── tests
│   └── auth.test.js            # Unit tests for authentication
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore file
├── package.json                 # NPM package configuration
└── README.md                    # Project documentation
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd smart-agriculture-monitoring-system
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your environment variables.

4. Start the application:
   ```
   npm start
   ```

## Usage
- Register a new user by sending a POST request to `/api/auth/register` with the required user details.
- Log in with your credentials by sending a POST request to `/api/auth/login`.
- Access sensor data and other functionalities as per the implemented routes.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.