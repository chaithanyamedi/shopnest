# ShopNest

A React storefront with a Spring Boot REST API and MySQL database.

## Project structure

- `frontend/` - React and Vite application
- `backend/` - Spring Boot REST API

## Features

- Browse, search, and filter products served by the backend
- Create, update, list, and delete products through the REST API
- Cart, demo checkout, and account/order history stored in browser LocalStorage
- Responsive React interface

The backend currently persists products only. Cart, account, and checkout data are demo features stored in the browser; this project does not provide user authentication or payment processing.

## Requirements

- Node.js and npm
- JDK 17 or later
- Maven
- MySQL Server

## Run the backend

1. Start MySQL. The default configuration creates/uses a database named `shopnest_db`.
2. From the `backend` directory, run:

   ```bash
   mvn spring-boot:run
   ```

3. The API runs at `http://localhost:8080`. On first startup, sample products are inserted if the products table is empty.

Configure database settings with environment variables when needed:

- `DB_URL` (default: `jdbc:mysql://localhost:3306/shopnest_db?createDatabaseIfNotExist=true`)
- `DB_USERNAME` (default: `root`)
- `DB_PASSWORD` (default: empty)

Do not commit real database credentials.

## Run the frontend

From the `frontend` directory, run:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The frontend requests products from `http://localhost:8080/api/products`; if the backend is unavailable, it displays the bundled sample catalog.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/products` | List products |
| GET | `/api/products/{id}` | Get one product |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |