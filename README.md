# Neha Dhaiya Cafe

A website for a modern, welcoming cafe. It shows the menu (coffee, tea, snacks, desserts) with prices, an About Us section, an image gallery and contact details. It includes a contact form (handled by a Node.js backend) and an AI chatbot that answers visitors' questions.

**Live demo:** https://neha-dhaiya-cafe.vercel.app/

## Features
- Responsive single-page website (Home, Menu, About, Gallery, Contact)
- Menu with prices
- Contact form connected to a backend API
- AI chatbot (Chatbase) to help visitors
- Backend REST API built with Node.js and Express

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **AI Chatbot:** Chatbase
- **Deployment:** Vercel

## Project Structure
```
My-website-/
├── frontend/        # Website (index.html, CSS, JS, images)
├── backend/
│   ├── server.js    # Express server and API routes
│   └── package.json
├── .gitignore
└── README.md
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server status |
| GET | /api/menu | Returns menu items |
| POST | /api/contact | Saves contact form message (name, email, message) |

## How to Run Locally
1. Install Node.js from https://nodejs.org/
2. Clone the repo:
   `git clone https://github.com/nehadahiya340/My-website-.git`
3. Go to the backend folder: `cd My-website-/backend`
4. Install dependencies: `npm install`
5. Start the server: `npm start`
6. Open http://localhost:3000 in your browser.

## Author
Neha Dahiya - BBA, Geeta University, Panipat
