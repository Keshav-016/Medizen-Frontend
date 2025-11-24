# Medizen - React TypeScript Project

This project is built using React with TypeScript and Vite as the project setup tool. The application is divided into three main panels: Customer, Pharmacist, and Admin, each with their own set of features and responsibilities.

## Panels Overview

### 1. Customer Panel

- **View Medicines:**<br>
  Customers can browse through a catalog of medicines without the need to log in.
- **Cart System:**<br>
  Medicines can be added to a cart without logging in, but placing an order requires authentication.
- **Manage Profile:**<br>
  Customers can update their personal information and manage their profile once logged in.
- **Order Medicines:**<br>
  After logging in, customers can order medicines.

### 2. Pharmacist Panel

- **Register/Login:**<br>
  Pharmacists must register then log in to access the platform.
- **View Orders (within 10Km radius):**<br>
  Pharmacists can see all orders placed by customers within a 10Km radius of their location.
- **Submit Quotations:**<br>
  Pharmacists can add quotations to customer orders. The customer will review and accept the best quotation.
- **Order Fulfillment:**<br>
  Once a customer accepts a quotation, the pharmacist is responsible for fulfilling the order.

### 3. Admin Panel

- **Manage Medicines:**<br>
  Admins can add, update, or delete medicines in the system.
- **Manage Customers:**<br>
  Admins can manage customer accounts.
- **Manage Pharmacists:**<br>
  Admins oversee pharmacists and approve their registration before they can start selling medicines.
- **Pharmacist Approval:**<br>
  Pharmacists cannot sell medicines until approved by the admin.

## Technology Stack

- **React (with TypeScript):**<br>
  Frontend library and language for building the user interface.
- **Vite:**<br>
  Fast and optimized development tool for React projects.
- **Redux:**<br>
  For managing state and handling API requests efficiently.

## Project Setup

### Installation

- **Clone the repository:**<br>
  `git clone https://kamal30@bitbucket.org/itobuztech/pharmacy-frontend.git`  
  then go to the root directory<br>
  `cd pharmacy-frontend`

- **Install dependencies:**<br>
  `npm install`

- **Start the development server:**<br>
  `npm run dev`

- **Build for production:**<br>
  `npm run build`

### Project Structure

- **/src** - Contains the main source code.
- **/src/components** - Reusable UI components.
- **/src/pages** - Different panels and routes (Customer, Pharmacist, Admin).
- **/src/services** - API integration and service layer.
- **/src/store** - State management using React Query and any Redux stores if used.

### Key Features

- **JWT Authentication:**<br> Role-based authentication for customers, pharmacists, and admins.
- **Role-based Access:**<br> Different panels and features are accessible based on the user's role.
- **Responsive Design:**<br> The app is fully responsive for all screen sizes.

## License

This project is licensed under the MIT License.
