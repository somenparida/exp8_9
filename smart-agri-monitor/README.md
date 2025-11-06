# Smart Agriculture Monitoring System

## Overview
The Smart Agriculture Monitoring System is a web application designed to help farmers monitor and manage their agricultural activities using sensor data. This application allows users to register, log in, and access real-time data from various sensors deployed in their fields.

## Features
- User registration and login
- Real-time monitoring of sensor data (temperature, humidity, etc.)
- Secure authentication using JWT
- Error handling middleware
- Input validation utilities

## Technologies Used
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JSON Web Tokens (JWT)
- dotenv for environment variable management

## Project Structure
```
smart-agri-monitor
├── src
│   ├── app.js
│   ├── server.js
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   ├── authController.js
│   │   └── sensorController.js
│   ├── models
│   │   ├── User.js
│   │   └── SensorData.js
│   ├── routes
│   │   ├── auth.js
│   │   └── sensors.js
│   ├── services
│   │   └── authService.js
│   ├── middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── utils
│       └── validators.js
├── tests
│   ├── auth.test.js
│   └── sensor.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd smart-agri-monitor
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your MongoDB connection string and JWT secret.

4. Start the server:
   ```
   npm start
   ```

5. Access the application at `http://localhost:3000`.

## Usage
- Register a new user by sending a POST request to `/api/auth/register` with the required user details.
- Log in with your credentials by sending a POST request to `/api/auth/login`.
- Access sensor data by sending GET requests to `/api/sensors`.

## Testing
Run the tests using:
```
npm test
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License.