# In-Memory Notes API

## Project Description

A simple REST API built using Node.js and Express.js.

This API supports CRUD operations (Create, Read, Update and Delete) for managing notes.

Notes are stored in an in-memory JavaScript array. No external database is required.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Vitest
- Supertest

## Installation

```bash
npm install
```

## Start the Server

```bash
npm start
```

Server URL: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| POST | /notes | Create a note | 201 |
| GET | /notes | Get all notes | 200 |
| GET | /notes/:id | Get one note | 200 |
| PUT | /notes/:id | Update a note | 200 |
| DELETE | /notes/:id | Delete a note | 204 |

## Request Body

Example:

```json
{
  "title": "My first note",
  "content": "Learning Node.js"
}
```

## Validation Rules

1. Title is required.
2. Title must be a non-empty string.
3. Title cannot exceed 100 characters.
4. Content must be a string.
5. Content cannot exceed 1000 characters.
6. Invalid IDs return 400.
7. Missing notes return 404.

## Error Handling

- 400: Invalid input or ID.
- 404: Note not found.

## Testing

Run automated tests:

```bash
npm test
```

The project includes 12 automated tests covering CRUD operations, validation and error handling.

## Storage

Notes are stored in memory using a JavaScript array.

Data resets when the server restarts.
