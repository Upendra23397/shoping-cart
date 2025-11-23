# Frontend E-Commerce Application

This is the frontend part of the e-commerce application built using React and TypeScript. It communicates with the backend service to provide a seamless shopping experience.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd ecommerce-app/frontend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

   This will start the development server and open the application in your default web browser.

## Folder Structure

- **public/**: Contains the static files, including the main HTML file.
- **src/**: Contains the source code for the React application.
  - **components/**: Reusable components like `ProductCard`.
  - **pages/**: Different pages of the application, such as `Home` and `Product`.
  - **services/**: API service for making requests to the backend.
  - **types/**: TypeScript interfaces for type safety.

## API Integration

The frontend communicates with the backend API to fetch product data and handle user interactions. Ensure that the backend service is running and accessible.

## Environment Variables

You can configure environment variables in the `.env` file located in the `frontend` directory. This includes settings like the API base URL.

## Testing

To run tests for the frontend application, you can use:
```
npm test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.