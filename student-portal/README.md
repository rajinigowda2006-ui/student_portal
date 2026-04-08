# 🎓 Student Service Portal

A complete full-stack web application with Node.js/Express backend, JSON file database,
and a 6-page HTML/CSS/JS frontend.

---

## 📁 Project Structure

```
student-portal/
│
├── backend/
│   ├── server.js        ← Express server + API routes
│   ├── data.json        ← JSON file database (auto-created)
│   └── package.json     ← Node.js dependencies
│
├── frontend/
│   ├── index.html       ← Home Page
│   ├── about.html       ← About Page
│   ├── services.html    ← Services Page
│   ├── contact.html     ← Contact Form Page
│   ├── admin.html       ← Admin Dashboard Page
│   ├── login.html       ← Login Page
│   ├── style.css        ← All styles
│   └── script.js        ← All frontend JavaScript
│
└── README.md
```

---

## 🚀 How to Run the Project

### Step 1: Install Node.js
Make sure Node.js (v16+) is installed: https://nodejs.org

### Step 2: Install Dependencies

```bash
cd student-portal/backend
npm install
```

### Step 3: Start the Backend Server

```bash
node server.js
```

You should see:
```
🎓 Student Service Portal is running!
🌐 Open: http://localhost:3000
```

### Step 4: Open the App

Open your browser and go to:
```
http://localhost:3000
```

The backend also serves all frontend pages automatically.

---

## 🔐 Admin Login Credentials

| Field    | Value  |
|----------|--------|
| Username | admin  |
| Password | 1234   |

---

## 🔌 API Endpoints

| Method | Endpoint          | Description                    |
|--------|-------------------|--------------------------------|
| GET    | /api/contacts     | Fetch all contact submissions  |
| POST   | /api/contacts     | Submit a new contact form      |
| DELETE | /api/contacts/:id | Delete a specific submission   |

---

## ✅ Features

- **6 Complete Pages**: Home, About, Services, Contact, Admin, Login
- **Working Contact Form**: Sends POST request to backend, stores in JSON
- **Admin Dashboard**: Fetches all submissions via GET, shows in table
- **Delete Entries**: Remove submissions from admin panel
- **Login Guard**: Admin page redirects to login if not authenticated
- **Mobile Responsive**: Works on all screen sizes
- **Clean Modern UI**: Navy + Amber academic aesthetic

---

## 🛠 Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend  | Node.js, Express.js |
| Database | JSON File (data.json) |
| API      | REST (GET, POST, DELETE) |
