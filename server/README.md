# Backend README

This is the Node.js and Express backend for the TODO app.

## Setup and Run

1. Install dependencies:

```bash
cd server
npm install
```

2. Create the environment file:

```bash
cp .env.example .env
```

Example values:

```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todo-app
CLIENT_URL=http://localhost:3000
```

3. Start the backend:

```bash
npm run dev
```

For a normal start:

```bash
npm start
```

The API runs at `http://localhost:4000`.

## MongoDB Connection Notes

- Local MongoDB:

```env
MONGODB_URI=mongodb://localhost:27017/todo-app
```

- MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/todo-app?retryWrites=true&w=majority
```

- If you use MongoDB Atlas, make sure the database user, network access rules, and connection string are configured correctly.

## API Endpoints

- `GET /api/todos`
- `POST /api/todos`
- `PUT /api/todos/:id`
- `PATCH /api/todos/:id/done`
- `DELETE /api/todos/:id`

## Assumptions

- MongoDB is available either locally or through Atlas.
- All endpoints are public.
- This is a single-user app with no authentication or authorization.

## Limitations

- No authentication or user-specific data separation.
- No pagination, filtering, or search.
- No automated backend tests are included.
- Swagger is included as optional local API documentation, but it is not required for the assignment.
