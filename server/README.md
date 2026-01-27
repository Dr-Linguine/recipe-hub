# Recipe Hub Server

This is the Express.js backend server for the Recipe Hub application.

## Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the server with:
```bash
npm start
```

The server will run on `http://localhost:3000`.

## API Endpoints

- `GET /api/recipes` - Returns a list of all recipes

## CORS

The server includes CORS middleware to allow requests from the Angular frontend.