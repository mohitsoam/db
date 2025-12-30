# Database CRUD Application

A React frontend with Express backend for performing CRUD operations on SQLite database tables using Drizzle ORM.

## Project Structure

```
.
├── server/          # Express backend API
├── frontend/        # React frontend application
├── schema.ts        # Drizzle schema definitions
├── drizzle/         # Database migrations
└── db.db           # SQLite database file
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

The setup script will automatically run after installation to create mock modules for `@karakeep/shared`. If you need to run it manually:

```bash
npm run setup
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 3. Configure Database

The backend will use the SQLite database file at `./db.db` by default. You can set a custom path using the `DATABASE_URL` environment variable:

```bash
export DATABASE_URL=./path/to/your/db.db
```

### 4. Run the Application

#### Start the Backend Server

From the **root** directory:

```bash
npm run server:dev
```

Or from the `server` directory (requires dependencies in root node_modules):

```bash
cd server
npm run dev
```

The server will start on `http://localhost:3001`

#### Start the Frontend Development Server

In the `frontend` directory (in a separate terminal):

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## Features

The application provides CRUD operations for the following entities:

- **Users**: Manage user accounts
- **Bookmarks**: Manage bookmarks
- **Tags**: Manage bookmark tags
- **Lists**: Manage bookmark lists

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

### Bookmarks
- `GET /api/bookmarks` - Get all bookmarks
- `GET /api/bookmarks/:id` - Get bookmark by ID
- `POST /api/bookmarks` - Create a new bookmark
- `PUT /api/bookmarks/:id` - Update a bookmark
- `DELETE /api/bookmarks/:id` - Delete a bookmark

### Tags
- `GET /api/tags` - Get all tags
- `GET /api/tags/:id` - Get tag by ID
- `POST /api/tags` - Create a new tag
- `PUT /api/tags/:id` - Update a tag
- `DELETE /api/tags/:id` - Delete a tag

### Lists
- `GET /api/lists` - Get all lists
- `GET /api/lists/:id` - Get list by ID
- `POST /api/lists` - Create a new list
- `PUT /api/lists/:id` - Update a list
- `DELETE /api/lists/:id` - Delete a list

## Development

### Backend

The backend uses Express.js with TypeScript. The server file is located at `server/index.ts`.

### Frontend

The frontend uses React with Vite. The main application component is at `frontend/src/App.tsx`.

## Notes

- Make sure the SQLite database file exists and has been migrated with your Drizzle migrations
- The backend uses the existing Drizzle schema from `schema.ts`
- Foreign key constraints are enabled in SQLite
- The frontend is configured to proxy API requests to the backend during development

