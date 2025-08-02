# 🎉 EventEase – Event Booking Platform

EventEase is a full-stack event booking web application that allows users to browse, create, and book events with ease. Whether it's a concert, workshop, or conference, EventEase simplifies the entire booking experience for users and organizers alike.

---

## 🚀 Project Overview

EventEase is built using the **MERN stack** and provides a seamless user experience for both event organizers and attendees. The platform supports features such as event discovery, bookings management, authentication, filtering by category or location, and real-time feedback with toast notifications.

---

## ✨ Features Implemented

### 👥 User
- ✅ Sign Up / Login (with token-based authentication)
- ✅ View all upcoming events
- ✅ Book an event
- ✅ View and cancel own bookings
- ✅ Filter events by date, category, or location

### 🧑‍💼 Organizer
- ✅ Create, update, or delete events
- ✅ View all attendees of their event
- ✅ Manage bookings and event details

### 🔧 Admin (optional scope)
- 🛠️ Manage all events and users (for future development)

### 💡 Common Features
- 🔍 Search and filter events
- 📆 Date-based event filtering
- 📍 Location and category filters
- 🖼️ Event image uploads
- 🔄 Real-time toast notifications (`react-hot-toast`)
- 🎨 Responsive UI with Tailwind CSS

---

## 🛠️ Tech Stack

### 💻 Frontend
- React.js
- React Router
- Redux Toolkit
- Tailwind CSS
- Axios
- react-hot-toast

### 🌐 Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JWT (for authentication)

---

## ⚙️ Setup Instructions

### 📁 Folder Structure

### 📁 Folder Structure
client/ # Frontend (React)

server/ # Backend (Express)

---

### 🔧 Backend Setup (server)

1. Go to the `server/` directory:

   ```bash
   cd server
2. Install backend dependencies:

```bash
npm install
```
3. Create a .env file with the following variables:

```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. Start the backend server:
```bash
npm run dev
```



🧩 Frontend Setup (client)

1. Open a new terminal and go to the client/ directory:
```bash
cd client
```

2. Install frontend dependencies:
```bash
npm install
```

3. Create a .env file (if needed for API base URL):

```bash
VITE_API_BASE_URL=http://localhost:5000
```

4. Start the frontend server:
```bash
npm run dev
```


👨‍💻 Author

Akhilesh Khatri

📍 Rishikesh, Uttarakhand

📧 akhileshkhatri4@gmail.com

💻 https://github.com/Akhilkhatri10