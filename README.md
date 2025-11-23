# E-commerce Application

This project is a basic e-commerce web service built using Go for the backend and React for the frontend. It utilizes GORM for database interactions and Gin for routing in the backend. The frontend is developed with TypeScript and provides a user-friendly interface for interacting with the e-commerce functionalities.

## Project Structure

```
ecommerce-app
├── backend                # Backend application
│   ├── cmd                # Command line tools
│   │   └── server         # Server entry point
│   ├── internal           # Internal application logic
│   │   ├── app            # Application setup
│   │   ├── models         # Database models
│   │   ├── controllers    # Request handlers
│   │   ├── routes         # API routes
│   │   └── db            # Database connection
│   ├── migrations         # Database migrations
│   ├── tests              # Unit tests
│   ├── go.mod             # Go module definition
│   ├── go.sum             # Go module checksums
│   ├── .env               # Environment variables
│   ├── Dockerfile         # Docker configuration
│   └── README.md          # Backend documentation
├── frontend               # Frontend application
│   ├── package.json       # NPM configuration
│   ├── tsconfig.json      # TypeScript configuration
│   ├── public             # Public assets
│   ├── src                # Source code
│   ├── .env               # Environment variables
│   └── README.md          # Frontend documentation
├── docker-compose.yml     # Docker Compose configuration
├── Makefile               # Build and run commands
└── README.md              # Overall project documentation
```

## Getting Started

### Prerequisites

- Go (1.16 or later)
- Node.js (14 or later)
- Docker (optional, for containerization)

### Backend Setup

1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   go mod tidy
   ```
3. Set up the environment variables in the `.env` file.
4. Run the migrations to set up the database:
   ```
   go run ./migrations/001_create_products.up.sql
   ```
5. Start the backend server:
   ```
   go run ./cmd/server/main.go
   ```

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Set up the environment variables in the `.env` file.
4. Start the frontend application:
   ```
   npm start
   ```

## API Usage

The backend exposes a RESTful API for managing products. Refer to the backend README for detailed API endpoints and usage.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.