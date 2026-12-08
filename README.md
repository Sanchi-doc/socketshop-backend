# Nuvio Backend

Backend for the Nuvio online store. The server provides a REST API for user registration, authentication, profile management, and product category operations.

## Technologies

- Node.js
- Express
- MongoDB and Mongoose
- JWT
- bcrypt
- Joi
- Multer
- Cloudinary

### Authentication

- `POST /api/auth/register` — register a user
- `POST /api/auth/login` — log in a user
- `POST /api/auth/logout` — log out of the account
- `GET /api/auth/refresh` — retrieve the current session

### User

- `GET /api/user/info` — get user information
- `PATCH /api/user/info/update` — update the name, email, or avatar

User routes require the following header:

`Authorization: Bearer <JWT_TOKEN>`

Avatar uploads use `multipart/form-data`. Supported image formats are PNG, JPEG, WebP, and GIF. The maximum file size is 10 MB.

### Categories

- `GET /api/products/categories` — get all categories
- `POST /api/products/categories` — add a category with an image

## Project Structure

- `app.js` — Express setup and route registration
- `server.js` — MongoDB connection and server startup
- `controllers` — request handlers
- `middlewares` — JWT authentication and file uploads
- `models` — MongoDB models and validation schemas
- `routers` — API routes
- `utils` — helper functions
- `images` — static images
- `temp` — temporary uploaded files

## Error Format

Errors are returned in JSON format using the `message` field and the corresponding HTTP status code.

Unknown routes return status `404`.
