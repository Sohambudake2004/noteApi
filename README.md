# Notes API

A RESTful Notes API built with Node.js, Express.js, and MySQL.

## Features

- Create Note
- Get All Notes
- Get Note By ID
- Update Note
- Delete Note

## Tech Stack

- Node.js
- Express.js
- MySQL
- dotenv

## Project Structure

```text
notes-api/

├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── config/
│   │   └── db.js
│   └── app.js
│
├── .env
├── .gitignore
├── README.md
├── package.json
└── server.js
```

## Installed Packages

### Production Dependencies

```bash
npm i express
npm i mysql2
npm i dotenv
```

### Development Dependencies (to install later)

```bash
npm i -D nodemon
```

## Environment Variables

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=notes_db
```

## API Endpoints

| Method | Endpoint | Description |
|----------|----------|----------|
| POST | /api/v1/notes | Create Note |
| GET | /api/v1/notes | Get All Notes |
| GET | /api/v1/notes/:id | Get Note By ID |
| PUT | /api/v1/notes/:id | Update Note |
| DELETE | /api/v1/notes/:id | Delete Note |

## Database

Database Name:

```sql
notes_db
```

Table:

```sql
notes
```

## Author

Atharv