# FoodIt

React + TypeScript food-delivery learning project with a JSON Server mock API.

## Run locally
1. From the FoodApp folder run `npm install`.
2. In a second terminal run `npm --prefix backend install`.
3. Start the API with `npm run server` (http://localhost:3001).
4. Start the frontend with `npm run dev`.

## Local demo admin
Email: `admin@foodit.local`
Password: `Admin@12345`

Set `ADMIN_PASSWORD` before starting the API to override the demo password. Change the development JWT secret before any shared deployment.

## Endpoints
- POST /register and POST /login (json-server-auth)
- GET /auth/me
- GET /restaurants, /categories, /dishes, /variants
- Catalog write operations require an admin Bearer token.

This is a local learning/mock setup only. JSON Server, the default secret and this demo admin are not production security. Use a production backend, HTTPS, proper validation, rate limiting and secure session handling for real users.
