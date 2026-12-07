# ShopNest — Presentation Matter

## Slide 1: Title
**ShopNest**  
A Responsive React Shopping Website  
Mini Project Presentation

---

## Slide 2: Project Overview
- ShopNest is a frontend e-commerce website.
- Built using React 18, JavaScript and CSS.
- Users can browse, search and filter products.
- The project includes Home, Product, Cart, Checkout and Account pages.

**Presentation speech:**  
“ShopNest is a responsive e-commerce frontend developed using React and Vite. It demonstrates basic shopping features without using a backend or database.”

---

## Slide 3: Problem and Solution
- Problem: A beginner needs a simple and interactive shopping website.
- Solution: Create a React application with reusable components.
- Pages are displayed dynamically without full page reloads.
- React state organizes the cart, selected product and active page.

**Presentation speech:**  
“The problem is that a beginner-friendly e-commerce project should be easy to understand. ShopNest solves this through reusable components and simple state management.”

---

## Slide 4: Features of the Website
- Home page with hero banner and popular products
- Product search and category filtering
- Product details with image, price, rating and description
- Shopping cart with quantity controls and total
- Account profile saved using LocalStorage
- Demo checkout form

**Presentation speech:**  
“The website provides all basic shopping activities, starting from product exploration to a demo order.”

---

## Slide 5: Technologies Used
- **React.js:** Reusable components, state and props
- **JavaScript ES6:** Logic, arrays, functions and events
- **JSX:** Component structure
- **CSS:** Layout and responsive design
- **Vite:** Development and build tool
- **LocalStorage:** Browser-side cart and profile storage

**Presentation speech:**  
“React creates the interface, JavaScript controls the application logic, CSS provides the design and Vite runs the project.”

---

## Slide 6: Project File Structure
- `main.jsx`: Starts the React application.
- `App.jsx`: Controls state and page navigation.
- `Navbar.jsx` and `Footer.jsx`: Shared layout components.
- `Home.jsx` and `Products.jsx`: Main shopping pages.
- `ProductCard.jsx` and `ProductDetails.jsx`: Product interface.
- `Cart.jsx`, `Checkout.jsx` and `Account.jsx`: User features.
- `productData.js`: Contains eight sample products.
- `App.css` and `index.css`: Control page styling.

**Presentation speech:**  
“The project has a component-based structure. Each component performs a separate task and the complete interface is displayed through `App.jsx`."

---

## Slide 7: How the Application Works
1. `index.html` loads the React root element.
2. `main.jsx` renders the `App` component using `createRoot()`.
3. `App.jsx` stores the current page and selected product.
4. `showPage()` displays the matching component.
5. User actions update state and React redraws the interface.

**Code matching:**
- HTML root: `document.getElementById("root")`
- Application render: `<App />`
- Strict mode: `<React.StrictMode>`

**Presentation speech:**  
“React begins at `main.jsx`. It selects the HTML root element and renders `App.jsx`, which controls the complete application.”

---

## Slide 8: Central State in App.jsx
- `currentPage`: Stores the active page.
- `selectedProduct`: Stores the product opened by the user.
- `cart`: Stores cart products and quantity values.
- The saved cart is loaded from LocalStorage during initialization.
- `useEffect` saves the cart whenever it changes.

**Code matching:**
- `useState("home")`
- `useState(null)`
- `useState(() => JSON.parse(...))`
- `useEffect(..., [cart])`

**Presentation speech:**  
“State stores changing values. `currentPage` controls navigation, `selectedProduct` stores product details and `cart` stores selected products.”

---

## Slide 9: Home Page
- `Home.jsx` displays the ShopNest hero section.
- The heading introduces everyday shopping.
- `Explore Products` changes the page to the Shop page.
- `products.slice(0, 4)` displays four popular products.
- `map()` creates one `ProductCard` for each product.

**Code matching:**
- `onView={viewProduct}`
- `onAdd={addToCart}`
- `setCurrentPage("products")`

**Presentation speech:**  
“The Home page contains a store banner and a selection of popular products. It provides a button that takes the user to the complete product collection.”

---

## Slide 10: Reusable Product Card
- `ProductCard.jsx` displays individual products.
- It shows category, name, rating, current price and old price.
- Clicking the image or name opens product details.
- Clicking `Add to Cart` calls `addToCart()`.

**Presentation speech:**  
“Instead of writing separate HTML for every product, the application uses one reusable `ProductCard` component. Product data is passed to it through props.”

---

## Slide 11: Product Page and Filtering
- `Products.jsx` stores the search text using `useState`.
- Category options are All, Fashion, Electronics and Home.
- `filter()` checks both search text and category.
- `toLowerCase()` makes searching case-insensitive.
- An empty message appears when no product matches.

**Code matching:**
- `matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())`
- `matchesCategory = category === "All" || product.category === category`

**Presentation speech:**  
“The Products page first checks whether the product name matches the search text. It then checks whether the product belongs to the selected category.”

---

## Slide 12: Product Data
- Product information is stored in `productData.js`.
- Each product is a JavaScript object.
- It contains `id`, `name`, `category`, `price`, `oldPrice`, `rating`, `image` and `description`.
- Eight sample products are available.

**Presentation speech:**  
“The project uses local sample data instead of a database or API. The product array is imported into `App.jsx` and passed to the required components.”

---

## Slide 13: Product Details Page
- `viewProduct()` saves the selected product.
- The active page changes to `details`.
- `ProductDetails.jsx` displays the complete product information.
- Users can add the product to the cart or return to products.
- `window.scrollTo(0, 0)` moves to the top of the page.

**Presentation speech:**  
“When a product is selected, the application stores it in `selectedProduct` and opens `ProductDetails.jsx` with the complete information.”

---

## Slide 14: Add to Cart Logic
- `addToCart()` receives a product.
- `find()` checks whether the product already exists.
- If it exists, quantity increases by one.
- If it is new, quantity is set to one.
- An alert confirms that the product was added.

**Code matching:**
- `{ ...item, quantity: item.quantity + 1 }`
- `{ ...product, quantity: 1 }`

**Presentation speech:**  
“The cart prevents duplicate entries. If the product is already in the cart, only its quantity is increased.”

---

## Slide 15: Shopping Cart Page
- `Cart.jsx` displays every cart item.
- Each item shows image, name, price and quantity.
- The minus button decreases quantity.
- The plus button increases quantity.
- The remove button deletes the item.
- The order summary displays item count and total.

**Presentation speech:**  
“The cart gives the user complete control over selected items. Quantity changes and removals are handled through React state.”

---

## Slide 16: Cart Calculations
- Total is calculated using `price × quantity`.
- `reduce()` adds all cart item totals.
- Quantity zero removes an item from the cart.
- Delivery is displayed as Free.

**Code matching:**
- `cart.reduce((sum, item) => sum + item.price * item.quantity, 0)`
- `.filter((item) => item.quantity > 0)`

**Presentation speech:**  
“The cart total is calculated dynamically whenever quantity changes. If quantity becomes zero, the item is filtered out of the cart.”

---

## Slide 17: LocalStorage
- Cart data is stored under `shopnest-cart`.
- Profile data is stored under `shopnest-profile`.
- `JSON.stringify()` converts JavaScript objects into text.
- `JSON.parse()` converts saved text back into objects.
- Saved data remains after the browser is refreshed.

**Presentation speech:**  
“LocalStorage provides browser-side storage. It is useful for a frontend practice project, but it is not suitable for sensitive or secure account data.”

---

## Slide 18: Account Page
- `Account.jsx` displays profile details.
- The avatar letter is taken from the profile name.
- Users can edit name, email and phone number.
- `Save Changes` stores the updated profile.
- Profile data is loaded from LocalStorage on the next visit.

**Code matching:**
- `profile.name.charAt(0).toUpperCase()`
- `localStorage.setItem("shopnest-profile", JSON.stringify(profile))`

**Presentation speech:**  
“The account page demonstrates controlled form inputs and browser storage. User details can be updated and saved locally.”

---

## Slide 19: Demo Checkout
- `Checkout.jsx` contains name, phone and address fields.
- HTML validation requires each field.
- The phone field validates a 10-digit number.
- `onOrderComplete()` clears the cart.
- The demo order returns the user to Home.

**Code matching:**
- `required`
- `pattern="[0-9]{10}"`
- `onSubmit={handleSubmit}`

**Important note:**  
“No real payment or real order is processed.”

**Presentation speech:**  
“Checkout demonstrates form handling and validation. It does not create a real order or collect payment because this project has only a frontend.”

---

## Slide 20: Live Demonstration
1. Run `npm run dev`.
2. Open the Home page.
3. Show four popular products.
4. Search for a product.
5. Filter by category.
6. Open Product Details.
7. Add products to the cart.
8. Increase or decrease quantity.
9. Remove an item if required.
10. Submit the demo checkout.
11. Save profile details in My Account.

---

## Slide 21: React Concepts Used
- **Components:** Reusable UI sections
- **Props:** Data passed from parent to child
- **State:** Changing values stored in React
- **Hooks:** `useState` and `useEffect`
- **Conditional rendering:** `showPage()` chooses the component
- **Array methods:** `map()`, `filter()` and `reduce()`
- **Event handling:** Button clicks and form submissions

---

## Slide 22: Scope and Limitations
- This is a frontend demonstration project.
- It has no database or backend API.
- It has no real login system.
- It does not process real payments.
- Orders are not stored on a server.
- Cart and profile data remain in the browser.

**Presentation speech:**  
“The project demonstrates frontend functionality, but a real e-commerce system would require backend, database and security services.”

---

## Slide 23: Future Improvements
- Add backend API and database.
- Add real registration and login.
- Add secure payment gateway.
- Add order history.
- Add product reviews and ratings.
- Add a wishlist.
- Add product inventory management.
- Add an admin dashboard.

---

## Slide 24: Conclusion
- ShopNest demonstrates a complete React shopping flow.
- Reusable components make the code organized.
- State manages pages, products and cart values.
- LocalStorage preserves cart and profile data.
- The project helped demonstrate component, props and state concepts.

**Presentation speech:**  
“ShopNest demonstrates the main ideas of a modern React frontend. It combines reusable components, state management, product filtering and browser storage in a simple application.”

---

## Short Presentation Script

> Good morning. My project name is ShopNest. It is a responsive frontend shopping website developed using React and Vite.
>
> The website contains a Home page, Products page, Product Details page, Shopping Cart, Checkout page and My Account page.
>
> The Home page displays the hero banner and popular products. The Products page provides search and category filtering. Selecting a product opens the details page.
>
> The user can add products to the cart and increase or decrease quantity. The cart calculates the total dynamically using item price and quantity.
>
> The Checkout page demonstrates form validation for the name, phone number and address. It clears the cart after a demo order. No real payment is collected.
>
> The Account page allows users to edit and save profile information using browser LocalStorage.
>
> The application is controlled by `App.jsx`, and reusable components receive data through props. It helped me understand React components, state, props, event handling and frontend application structure.
>
> Thank you.

---

## Viva Quick Answers

**What is JSX?**  
JSX is JavaScript syntax that allows HTML-like code inside React components.

**What is a component?**  
A component is a reusable and independent part of a user interface.

**What are props?**  
Props are read-only values passed from a parent component to a child component.

**What is state?**  
State stores changing values that React uses to update the interface.

**What is `useState`?**  
It is a React Hook used to create and update component state.

**What is `useEffect`?**  
It performs actions after rendering or state updates.

**What is Vite?**  
Vite is a frontend development and build tool.

**Why is LocalStorage used?**  
It stores cart and profile data in the user's browser.

**What is conditional rendering?**  
It means displaying components based on a condition.

**What is the purpose of `map()`?**  
It creates UI elements by processing each item in an array.

**What is the purpose of `filter()`?**  
It creates a new array containing only matching items.

**What is the purpose of `reduce()`?**  
It combines array values into one final result, such as a cart total.
