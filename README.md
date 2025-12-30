# eShop Redux (Full Stack)

This is a Full Stack E-commerce application built with React, Redux, Node.js, Express, and PostgreSQL (Neon DB).

## Tech Stack
-   **Frontend**: React, Redux Toolkit, Vite
-   **Backend**: Node.js, Express
-   **Database**: PostgreSQL (Neon DB)

## Prerequisites
-   Node.js installed
-   Git installed
-   A Neon DB account (connection string required)

## Setup & Run

### 1. Database Setup
The backend is configured to connect to a Neon PostgreSQL database.
Ensure you have a `.env` file in the `server/` directory with your connection string:
```
DATABASE_URL="postgresql://<user>:<password>@<host>/<dbname>?sslmode=require"
```

### 2. Start Backend
Open a terminal and run:
```bash
cd server
npm install  # If not installed
npm run dev
```
The server will run on `http://localhost:5000`.
*Note: On first run, it will automatically create the `products` table and seed it with data.*

### 3. Start Frontend
Open a **new** terminal (keep the backend running) and run:
```bash
npm install # If not installed
npm run dev
```
The application will run on `http://localhost:5173`.
All API requests to `/api/*` are proxied to the backend.

## Project Structure
-   `src/`: Frontend React application
-   `server/`: Backend Express application
