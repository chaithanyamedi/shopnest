# ShopNest

Full-stack shopping website with a React/Vite frontend and Spring Boot backend.

## Project Structure

- `frontend/` - React storefront
- `backend/` - Spring Boot REST API

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## Backend

Configure MySQL using environment variables:

```bash
DB_URL=jdbc:mysql://localhost:3306/shopnest_db?createDatabaseIfNotExist=true
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

Run the backend:

```bash
cd backend
mvn spring-boot:run
```

Backend API: http://localhost:8080/api/products

## Features

- Product browsing and search
- Category filtering
- Product details
- Shopping cart
- Checkout flow
- LocalStorage account and order history
- Spring Boot REST API with MySQL
