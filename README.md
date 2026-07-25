# 🎉 EventSphere

<div align="center">

![EventSphere Banner](https://img.shields.io/badge/EventSphere-Event%20Management-blueviolet?style=for-the-badge)

### A Full-Stack Event Management & Booking Platform built with the MERN Stack

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb)](https://mongodb.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=flat-square)]
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)]

**Making Event Discovery & Booking Simple, Fast and Secure**

</div>

---

# 📖 Overview

EventSphere is a **full-stack event management platform** where users can discover, explore, and book events while organizers can create and manage them through an intuitive dashboard.

The platform provides secure authentication, role-based access, event booking, seat management, image uploads, and an interactive responsive UI.

---

# ✨ Features

## 👤 User Features

- 🔐 Secure Login & Registration
- 🎟️ Browse Available Events
- 🔍 Search Events
- 📂 Filter by Categories
- 📅 View Event Details
- ✅ Book Events
- 👤 User Dashboard
- 📱 Fully Responsive Design

---

## 🛠 Admin Features

- ➕ Create Events
- ✏️ Edit Events
- ❌ Delete Events
- 📊 Admin Dashboard
- 👥 Manage Users
- 📅 Manage Bookings
- 🖼 Upload Event Images using Cloudinary
- 📉 Automatic Seat Count Management

---

# 🏗 Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS
- Context API

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

## Cloud Services

- Cloudinary

## Development Tools

- VS Code
- Postman
- Git
- GitHub

---

# 📂 Project Structure

```
EventSphere/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── Context/
│   │   ├── Services/
│   │   ├── Assets/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── Controllers/
│   ├── Models/
│   ├── Routes/
│   ├── Middleware/
│   ├── Config/
│   ├── Utils/
│   └── server.js
│
└── README.md
```

---

# 🔐 Authentication

EventSphere uses **JWT (JSON Web Token)** authentication.

Features include:

- User Registration
- Secure Login
- Password Hashing using Bcrypt
- Protected Routes
- Role-Based Authorization
- Token Verification

---

# 📸 Screenshots

> Add your screenshots here.

### Home Page


<img width="1533" height="908" alt="Home" src="https://github.com/user-attachments/assets/d36da0cc-16ce-4060-a129-ffaf82203be9" />



### Admin Dashboard

<img width="1896" height="907" alt="Dashboard" src="https://github.com/user-attachments/assets/c26cb11a-1e2f-4ee8-a2a8-0cbfb8874b37" />



# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/mihirbinnar/EventSphere.git
```

Move into the project

```bash
cd EventSphere
```

---

## Install Backend

```bash
cd server
npm install
```

---

## Install Frontend

```bash
cd client
npm install
```

---

# ⚙ Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=Your MongoDB URL

JWT_SECRET=Your JWT Secret

CLOUDINARY_CLOUD_NAME=Your Cloud Name

CLOUDINARY_API_KEY=Your API Key

CLOUDINARY_API_SECRET=Your API Secret
```

---

# ▶ Running the Project

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
cd client
npm run dev
```

---

# 📌 Future Improvements

- 💳 Online Payment Gateway
- 📩 Email Notifications
- 📱 Mobile App
- 🎫 QR Code Tickets
- ⭐ Event Reviews & Ratings
- ❤️ Wishlist
- 📍 Google Maps Integration
- 📈 Analytics Dashboard
- 🔔 Real-time Notifications

---

# 📊 Workflow

```
User
   │
   ▼
Authentication
   │
   ▼
Browse Events
   │
   ▼
Book Event
   │
   ▼
Booking Stored in MongoDB
   │
   ▼
Seat Count Updated
```

---

# 💡 Learning Outcomes

During this project I gained practical experience in:

- MERN Stack Development
- REST API Development
- MongoDB Database Design
- JWT Authentication
- Role-Based Access Control
- React Context API
- Cloudinary Integration
- CRUD Operations
- Responsive UI Design
- Git & GitHub Workflow

---

# 👨‍💻 Author

## Mihir Binnar

Computer Engineering Student

- LinkedIn: https://www.linkedin.com/in/your-linkedin/
- GitHub: https://github.com/mihirbinnar

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# ⭐ Support

If you like this project,

⭐ Star this repository

🍴 Fork it

🛠 Contribute

---

<div align="center">

## ⭐ Thank You for Visiting ⭐

Made with ❤️ using the MERN Stack

</div>
