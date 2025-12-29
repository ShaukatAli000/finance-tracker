# Personal Finance Tracker

A full-stack MERN application for tracking personal finances with income and expense management.

## Features

- 🔐 User Authentication (Register/Login with Username & Password)
- 💰 Transaction Management (Add, Edit, Delete)
- 📊 Dashboard with Statistics
- 📈 Category Breakdown Charts
- 🎨 Custom Color Theme (Coral Orange & Smokey White)

## Tech Stack

- **Frontend**: React, React Router, Chart.js
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the server directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-tracker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The client will run on `http://localhost:3000`

## Project Structure

```
finance-tracker/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── context/      # React Context (Auth)
│   │   ├── pages/        # Page components
│   │   └── App.js
│   └── package.json
├── server/                # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── server.js
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user (requires: name, username, password; email optional)
- `POST /api/auth/login` - Login user (requires: username, password)
- `GET /api/auth/me` - Get current user (protected)

### Transactions

- `GET /api/transactions` - Get all transactions (protected)
- `GET /api/transactions/stats` - Get statistics (protected)
- `POST /api/transactions` - Create transaction (protected)
- `PUT /api/transactions/:id` - Update transaction (protected)
- `DELETE /api/transactions/:id` - Delete transaction (protected)

## Color Theme

- Primary Color: `rgb(224, 83, 31)` (Coral Orange)
- Background: `#f5f5f5` (Smokey White)
- Text: Dark gray/black on light backgrounds

## License

ISC
