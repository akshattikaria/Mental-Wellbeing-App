# Mental Well-Being Check-In App

A personal mental wellness tracker that runs on your PC with a local SQLite database.

## Requirements

Install Node.js (v18 or newer) from: https://nodejs.org  
That's it — no other software needed.

## How to Run

### Windows
Double-click `start.bat`  
Then open http://localhost:5173 in your browser.

### Mac / Linux
```
chmod +x start.sh && ./start.sh
```

Or on any platform:
```
npm install   # First time only
npm run start
```

## Your Database

All data is saved in `server/wellbeing.db` — a single file on your computer.
- Never uploaded anywhere
- Back it up by copying that one file
- Deleting it resets all data

## Features

- Real accounts with bcrypt-hashed passwords
- All assessments, reflections, and moods persist between sessions
- Session remembered for 30 days (JWT token)
- Badges and streaks saved to database

## Good to know

- NOVA, the chat helper, gives pre-written replies. It is not connected to an AI model. `NOVA_CHATGPT_INTEGRATION.md` explains how to connect one.
- The secret that signs logins is created on first run in `server/.jwt-secret`. Set `JWT_SECRET` to use your own.
- The database and the secret are ignored by git. Never commit them.
- This is a student project, not a medical tool. It does not replace professional help.
