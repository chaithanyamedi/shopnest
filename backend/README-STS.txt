SHOPNEST BACKEND - SPRING TOOLS FOR ECLIPSE

REQUIREMENTS
1. JDK 17 or later
2. Spring Tools for Eclipse
3. MySQL Server running locally
4. Internet connection for Maven to download dependencies the first time

IMPORT INTO SPRING TOOLS FOR ECLIPSE
1. Extract shopnest-backend-sts.zip.
2. Open Spring Tools for Eclipse.
3. Select File > Import.
4. Select Maven > Existing Maven Projects, then click Next.
5. Browse to the extracted shopnest-backend-sts folder.
6. Select the pom.xml file and click Finish.
7. Wait for Maven dependencies to finish downloading.

DATABASE SETUP
1. Open MySQL Workbench or MySQL Command Line.
2. Run: CREATE DATABASE shopnest_db;
3. Open src/main/resources/application.properties.
4. Replace YOUR_MYSQL_PASSWORD with your MySQL root password.
5. Save the file.

RUN
1. In Package Explorer, open ShopnestBackendApplication.java.
2. Right-click the file.
3. Select Run As > Spring Boot App.
4. Wait for the application to start on port 8080.

TEST
Open: http://localhost:8080/api/products

The first run inserts sample products automatically if the products table is empty.
The backend supports:
GET    /api/products       list products
GET    /api/products/{id}  get one product
POST   /api/products       add product
PUT    /api/products/{id}  update product
DELETE /api/products/{id}  delete product

IMPORTANT
This project currently provides product APIs only. User login, cart, checkout and order APIs are not included yet.
The React Vite frontend is expected at http://localhost:5173 for CORS access.
