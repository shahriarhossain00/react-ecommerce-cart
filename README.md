# React E-Commerce Cart

A responsive e-commerce application built with React, featuring dynamic product listing, product details, and a fully functional shopping cart. The project focuses on reusable components, centralized state management, and a clean user experience.

## Features

- Dynamic product listing using REST API
- API pagination to retrieve all products
- Individual product details page
- Product search, brand filtering, and price sorting
- Add to cart, remove products, and update quantities
- Stock-based quantity validation
- Automatic subtotal and total price calculation
- Persistent cart using LocalStorage
- Snackbar notifications using Material UI
- Responsive and minimal user interface

## Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- React Router
- Context API
- Material UI
- CSS3 & CSS Grid
- REST API
- LocalStorage

## Project Architecture

The application follows a modular structure with separate components, pages, services, context, and custom hooks to maintain clean, reusable, and maintainable code.

Cart state is managed globally using React Context API, while API requests are handled through a dedicated service layer.

## API & Data Management

The application uses read-only GET requests to retrieve product data. All cart operations are handled locally without modifying the backend or database.

## Developer Intern

**Shahriar Hossain Arafat**
