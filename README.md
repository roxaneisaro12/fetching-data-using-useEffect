# Product Catalog – React Data Fetching

A React product catalog application developed as part of Week 9 learning activities on data fetching in React. The project explores fetching data from APIs, managing server state, caching, mutations, and pagination using Axios and TanStack Query.

## GitHub Repository

https://github.com/roxaneisaro12/fetching-data-using-useEffect

## Live Demo

Coming soon — deployment with Vercel.

## Features

- Fetch and display products from the DummyJSON API.
- Search products by name or keyword.
- Filter products by category.
- View individual product details.
- Add new products.
- Edit existing products.
- Delete products.
- Pagination using a Load More button.
- Automatic product loading using Infinite Scroll.
- Loading, error, and empty states.
- Query caching to reduce unnecessary API requests.
- Retry handling for failed requests.
- Navigation between application pages.

## Technologies Used

- React
- JavaScript
- Vite
- Tailwind CSS
- Axios
- TanStack React Query
- React Router DOM
- DummyJSON API

## API

The application uses the DummyJSON Products API.

API base URL:

https://dummyjson.com

Products endpoint:

https://dummyjson.com/products

## Project Structure

```text
src/
├── api/
│   ├── client.js
│   └── product.js
├── components/
│   ├── CatalogNav.jsx
│   ├── PageDetail.jsx
│   └── ProductPage.jsx
├── hooks/
│   ├── useProducts.js
│   ├── useInfiniteProducts.js
│   ├── useDeleteProduct.js
│   └── useUpdateProduct.js
├── pages/
│   ├── AddProduct.jsx
│   ├── PageCategories.jsx
│   ├── InfiniteProducts.jsx
│   ├── LoadMoreProducts.jsx
│   └── PageDetails.jsx
└── App.jsx
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/roxaneisaro12/fetching-data-using-useEffect.git
```

### 2. Navigate to the project folder

```bash
cd fetching-data-using-useEffect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal to view the application.

## Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Data Fetching and State Management

Axios is used to make HTTP requests through a centralized API client.

TanStack React Query manages server state and provides:

- Query caching
- Loading and error states
- Refetching
- Query invalidation
- Mutations for product operations
- Infinite queries for pagination

## Pagination

The application demonstrates two approaches to loading products:

### Load More

Products are fetched in batches. The user clicks the Load More Products button to retrieve the next batch.

### Infinite Scroll

Additional products are fetched automatically when the user scrolls toward the bottom of the product list.

Both approaches use paginated API requests with limit and skip parameters.

## Learning Objectives

This project demonstrates practical understanding of:

- Data fetching in React
- API integration using Axios
- useEffect and asynchronous operations
- Server-state management
- TanStack Query
- Query keys and caching
- Mutations
- Search and filtering
- Pagination
- Infinite scrolling
- Loading and error handling
- React Router navigation

## Author

Roxane
