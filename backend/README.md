# Todo Application Backend

## Overview
This backend application is built using Node.js and Express, providing a RESTful API for managing a Todo application. It includes user authentication and CRUD operations for todos.

## Features
- User authentication with JWT
- CRUD operations for todos
- MySQL database integration
- Middleware for token verification

## Setup Instructions

### Prerequisites
- Node.js installed
- MySQL server running

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd todo-app/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the `backend` directory with the following content:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=todo_app
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

4. Initialize the database:
   - The application will automatically create the database and necessary tables on the first run.

### Running the Application
To start the server, run:
```
node server.js
```
The server will be running on `http://localhost:5000`.

### API Endpoints
- **POST /auth/login**: Authenticate user and return a JWT token.
- **GET /todos**: Retrieve all todos for the authenticated user.
- **POST /todos**: Add a new todo for the authenticated user.
- **PUT /todos/:id**: Update the status of a todo.
- **DELETE /todos/:id**: Delete a todo.

## Sample User
- Email: `test@example.com`
- Password: `password123`

## License
This project is licensed under the MIT License.