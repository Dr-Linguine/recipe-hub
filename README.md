# RecipeHub
Web Applications for recipe hosting

## Project Structure

- `client/` - Angular frontend application
- `server/` - Express.js backend API

## Getting Started

### Backend (Server)

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3000`.

### Frontend (Client)

1. Navigate to the client directory:
   ```bash
   cd client/recipe-hub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run start:dashboard
   ```

The Angular app will run on `http://localhost:4200`.

## API Endpoints

- `GET /api/recipes` - Returns a list of all recipes
