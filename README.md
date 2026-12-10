# 💊 E-Pharmacy

**E-Pharmacy** is a responsive web application designed to help users browse
medicines, explore pharmacy stores, discover special offers, and place orders
online.

Users can search and filter medicines, view detailed product information, read
customer reviews, manage their shopping cart, and complete the checkout process.

🔗 **Live Demo:** https://e-pharmacy-frontend-six.vercel.app/

---

## ✨ Features

- **User Authentication** — registration, login, logout, and session
  restoration.
- **Protected Routes** — authenticated access to shopping cart and checkout.
- **Authentication Modal** — registration and login without leaving the current
  page.
- **Home Page** — promotional banners, special offers, pharmacy stores, and
  customer reviews.
- **Medicine Catalog** — browse available medicines with images, prices, and
  product information.
- **Search & Filtering** — search medicines by name and filter by category or
  discount.
- **Pagination** — navigate through medicine listings and product reviews.
- **Medicine Details** — view product descriptions, usage information,
  precautions, and ratings.
- **Medicine Stores** — explore pharmacy stores, contact information, ratings,
  and opening status.
- **Pharmacy Details** — view detailed pharmacy information and working hours.
- **Shopping Cart** — add and remove products, update quantities, and view the
  order total.
- **Checkout** — enter shipping information, select a payment method, and place
  an order.
- **Responsive Design** — mobile, tablet, and desktop layouts.
- **Loading States** — reusable loading indicators for asynchronous requests.
- **Error Handling** — custom 404 page, error boundary, and toast notifications.

## 🛠️ Tech Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- CSS Modules
- Zustand

### Forms & Validation

- React Forms
- FormData
- Yup

### API & Utilities

- Axios
- React Hot Toast
- React Icons

### Authentication

- HTTP-only cookies
- JWT-based authentication
- Next.js Proxy
- Next.js API Route Handlers

## 🏗️ Architecture

The application uses the Next.js App Router and separates routing, reusable UI
components, API requests, and state management.

- **App Router** — file-based routing and shared layouts.
- **Reusable Components** — shared navigation, forms, cards, modals, pagination,
  and loaders.
- **API Layer** — HTTP requests using Axios.
- **Route Handlers** — server-side API request handling.
- **Zustand** — authentication and shopping cart state management.
- **React Forms & Yup** — form handling and validation.
- **CSS Modules** — component-scoped responsive styling.
- **Next.js Image** — image rendering and optimization.
- **Next.js Proxy** — protected and guest-only route handling.
- **Error Boundaries** — error handling and retry functionality.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

**1. Clone the repository:**

```bash
git clone https://github.com/TetianaMendel/e-pharmacy-frontend.git
```

**2. Navigate to the project directory:**

```bash
cd e-pharmacy-frontend
```

**3. Install dependencies:**

```bash
npm install
```

**4. Configure environment variables:**

Create a `.env` file in the project root and configure the environment variables
required by the application.

Keep private credentials out of version control.

**5. Start the development server:**

```bash
npm run dev
```

**6. Open the application:**

[http://localhost:3000](http://localhost:3000)

## 📜 Available Commands

| Command            | Description                  |
| ------------------ | ---------------------------- |
| `npm run dev`      | Start the development server |
| `npm run build`    | Create a production build    |
| `npm run start`    | Start the production server  |
| `npx eslint .`     | Run ESLint                   |
| `npx tsc --noEmit` | Run TypeScript checks        |

## 📱 Responsive Design

E-Pharmacy follows a mobile-first approach and supports responsive layouts for
mobile, tablet, and desktop devices.

The interface follows the provided Figma design.

## 🔐 Authentication

The application uses HTTP-only cookies for session management and Zustand for
client-side authentication state.

Authentication is restored through `/api/auth/user-info`.

The private route `/cart` is accessible only to authenticated users.

Guest users can browse medicines and pharmacy stores without authentication.

## 📦 Shopping Cart & Checkout

The application allows authenticated users to manage their shopping cart, update
product quantities, remove items, and place orders.

Available payment methods:

- Cash On Delivery
- Bank

The checkout functionality is implemented for demonstration purposes and does
not process real payments.

## 👩‍💻 Author

**Tetiana Mendel**

[GitHub](https://github.com/TetianaMendel)

## 🎨 Design

[Figma — E-Pharmacy](<https://www.figma.com/file/qrKzOBVqM6zOZNFkTOpEO0/E-PHARMACY-(clients)?type=design&node-id=0-1&mode=design>)
