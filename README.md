# ShopSphere Project - MERN Stack

###  Project Structure Map
ShopSphere Project/
├── README.md               <-- Instructions
├── sample_products.json    <-- Database Backup
├── backend/                # Node.js & Express
│   ├── models/             # Database Schema
│   ├── routes/             # API Endpoints
│   └── server.js           # Entry Point
└── frontend/               # React UI
    └── src/
        ├── components/     # UI Components
        └── App.js          # Main Logic

---

###  Execution Steps

#### 1. Database Setup
- Connect MongoDB Compass to `mongodb://localhost:27017`.
- Create a database named `ShopSphere`.

#### 2. Backend Start
- Open terminal in `/backend`.
- Run `npm install`.
- Run `npx nodemon server.js`.
- **Note**: Terminal must show "✅ MongoDB Connected!" for the Edit/Update buttons to work.

#### 3. Frontend Start
- Open terminal in `/frontend`.
- Run `npm install`.
- Run `npm start`.

---

###  API Endpoints
- **GET** `/api/products` : Fetch all items.
- **POST** `/api/products/add` : Add new item.
- **PUT** `/api/products/:id` : Update existing item (Fixes "Operation Failed" error).
- **DELETE** `/api/products/:id` : Remove item.

---

###  Key Features
- **Currency**: All amounts displayed in **INR (₹)**.
- **Admin**: Full Update/Delete functionality for product management.
- **Cart**: Real-time total calculation and checkout success alert.