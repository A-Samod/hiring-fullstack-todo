# Frontend README

This is the React frontend for the TODO app.

## Setup and Run

1. Install dependencies:

```bash
cd client
npm install
```

2. Create the environment file:

```bash
cp .env.example .env
```

Default value:

```env
REACT_APP_API_URL=http://localhost:4000/api
```

3. Start the frontend:

```bash
npm start
```

The app runs at `http://localhost:3000`.

## Notes

- The frontend expects the backend API to be running at `http://localhost:4000`.
- `client/package.json` also includes a dev proxy for `http://localhost:4000`.

## Assumptions

- The backend server is running locally.
- The backend returns the expected JSON shape for all TODO endpoints.
- This is a single-user app with no authentication.

## Limitations

- No authentication or user accounts.
- No pagination, filtering, or search.
- No offline support.
- No automated frontend tests are included.
