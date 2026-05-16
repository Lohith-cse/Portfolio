# Lohith R — Personal Portfolio

A full-stack personal portfolio built with Node.js, Express, MongoDB, and vanilla HTML/CSS/JS.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (Glassmorphism dark UI)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)
- **Deploy:** Vercel / Heroku

## Local Setup

### Prerequisites
- Node.js >= 18
- MongoDB running locally or a MongoDB Atlas URI

### Steps

```bash
# 1. Install dependencies
cd portfolio
npm install

# 2. Configure environment
# Edit .env and set your MONGO_URI

# 3. Seed the database with projects
node seed.js

# 4. Start the server
npm run dev        # development (nodemon)
npm start          # production
```

Open `http://localhost:5000`

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set `MONGO_URI` in Vercel environment variables dashboard.

## Deploy to Heroku

```bash
heroku create lohith-portfolio
heroku config:set MONGO_URI=<your_mongo_uri>
git push heroku main
```

## Project Structure

```
portfolio/
├── config/db.js          # MongoDB connection
├── models/Project.js     # Project schema
├── routes/projects.js    # REST API routes
├── public/
│   ├── index.html        # Main HTML
│   ├── css/style.css     # Styles
│   └── js/main.js        # Frontend JS
├── server.js             # Express entry point
├── seed.js               # DB seeder
└── vercel.json           # Vercel config
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | Get all projects |
| POST | /api/projects | Add a project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |
