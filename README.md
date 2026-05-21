# Food Delivery App

A simple full-stack food delivery application built for learning Next.js and NestJS.

---

## Screenshot

![Home Page](./screenshots/home.png)

![Foods Page](./screenshots/foods.png)

---

## Features

- View all foods
- View single food details
- Add new food
- Create orders
- View all orders

---

## Note

This project is currently optimized for desktop screens and is not fully responsive for mobile devices yet.

---

## Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Axios
- Lucide React

### Backend

- NestJS
- MongoDB
- Mongoose

---

## Project Structure

```bash
food-delivery/
│
├── backend/
├── frontend/
├── screenshots/
│   ├── home.png
│   └── foods.png
└── README.md
```

---

## Installation

### Clone Project

```bash
git clone git@github.com:ahosan-h/food-delivery.git
```

---

# Backend Setup

```bash
cd backend
npm install
npm run start:dev
```

Create `.env`

```env
MONGO_URI=your_mongodb_uri
PORT=your_port_number
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:your_port_number
```

---

## API Endpoints

### Foods

```bash
GET    /foods
GET    /foods/:id
POST   /foods
```

### Orders

```bash
GET    /orders
POST   /orders
```

---

## Author

Built by Rohan
