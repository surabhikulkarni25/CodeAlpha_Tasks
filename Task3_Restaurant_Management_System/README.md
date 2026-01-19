## Task 3 – Restaurant Management System

This project is a Restaurant Management System built using Node.js, Express, and MongoDB.

### Features

- Displays a list of menu items with prices
- Allows users to add items to a cart and place orders
- Stores orders in MongoDB and automatically updates inventory quantities
- Displays inventory items with live stock levels
- Provides an orders page to view all past orders
- Enables customers to make table reservations with name, email, date, time, and guests
- Shows table availability (Available/Unavailable) based on reservations
- Prevents overlapping reservations for the same table, date, and time
- Data persists even after server restart

### Technologies Used

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML

### How to Run

1. Install required packages using `npm install`
2. Make sure MongoDB is running locally
3. Seed initial data:
   - Menu: `node seeds/seedMenu.js`
   - Inventory: `node seeds/seedInventory.js`
   - Tables: `node seeds/seedTables.js`
4. Start the server using `node server.js`
5. Open browser and visit:
   - Menu Page: `http://localhost:5000/menu.html`
   - Inventory Page: `http://localhost:5000/inventory.html`
   - Orders Page: `http://localhost:5000/orders.html`
   - Reservations Page: `http://localhost:5000/reservation.html`
