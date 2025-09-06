# Buy Busy - E-Commerce React App

## Overview

Buy Busy is a responsive e-commerce web application built with React. It features product browsing, filtering by price and category, user authentication, and shopping cart management using React Context API and Firebase Firestore.

---

## Features

- Browse products with images, prices, and categories
- Search products by name
- Filter products by price range and category
- User authentication (Sign In / Sign Up)
- Add/remove products to/from cart
- Adjust product quantity in the cart
- View order history with detailed order information
- Responsive and modern UI with FontAwesome icons

---

## Tech Stack

- React.js (Functional Components & Hooks)
- React Router v6 (Navigation)
- Redux-toolkit (State management)
- Firebase Firestore (Backend database)
- CSS Modules (Component-scoped styles)
- FontAwesome (Icons)

---

## Folder Structure
```bash
src/
├── components/
│ ├── Card.jsx
│ ├── CartDetails.jsx
│ ├── FilterBar.jsx
│ ├── HomeContainer.jsx
│ ├── MainContainer.jsx
│ └── Navbar.jsx
├── redux/
│ ├── authReducer.jsx
│ └── productReducer.jsx
│ └── store.jsx
├── pages/
│ ├── Cart.jsx
│ ├── Home.jsx
│ ├── Orders.jsx
│ ├── Signin.jsx
│ ├── Signup.jsx
│ └── Errorpage.jsx
├── styles/
│ ├── card.module.css
│ ├── cardetails.module.css
│ ├── filterbar.module.css
│ ├── homecontainer.module.css
│ ├── maincompo.module.css
│ ├── myorders.module.css
│ └── navbar.module.css
├── App.jsx
└── index.html

---

## Installation And Running

run command--> npm install
then run--> npm run dev
open this link--> http://localhost:5173/
