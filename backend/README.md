# Backend E-Commerce Application

This is a basic e-commerce web service built using Go with GORM, Gin, and Ginkgo for the backend, and a React web app for the user interface.

## Backend Setup

### Prerequisites

- Go (1.16 or later)
- Docker (for containerization)
- PostgreSQL (or any other supported database)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd ecommerce-app/backend
   ```

2. Install dependencies:

   ```
   go mod tidy
   ```

3. Set up environment variables:

   Create a `.env` file in the `backend` directory with the following content:

   ```
   DATABASE_URL=your_database_url
   ```

4. Run database migrations:

   ```
   go run ./internal/db/gorm.go
   ```

5. Start the server:

   ```
   go run ./cmd/server/main.go
   ```

### API Endpoints

- `POST /api/products` - Create a new product
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get details of a specific product

## Frontend Setup

### Prerequisites

- Node.js (14 or later)
- npm or yarn

### Installation

1. Navigate to the frontend directory:

   ```
   cd ecommerce-app/frontend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm start
   ```

### Accessing the Application

Open your browser and navigate to `http://localhost:3000` to access the frontend application.

## Project Structure

- **backend/** - Contains the backend application code.
- **frontend/** - Contains the React application code.
- **docker-compose.yml** - Defines the services for the application.
- **Makefile** - Contains commands for building and running the application.

## Testing

To run tests for the backend, use:

```
go test ./tests
```

## License

This project is licensed under the MIT License. See the LICENSE file for details.