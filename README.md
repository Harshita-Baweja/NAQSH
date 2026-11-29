# NAQSH – Luxury Fashion E-commerce Website

NAQSH is a full-stack luxury fashion e-commerce web application designed to provide a premium online shopping experience. The platform presents curated fashion collections through an elegant interface inspired by traditional Indian craftsmanship and contemporary fashion.

Users can explore collections, view product details, search for products, manage a wishlist, and interact with a shopping bag. The application uses a React-based frontend, an Express.js backend API, and Firebase services for configured application data and authentication features.

## Live Project

- **Live Website:** https://naqsh-teal.vercel.app
- **GitHub Repository:** https://github.com/Harshita-Baweja/NAQSH
- **Backend API:** https://naqsh-api.onrender.com
- **API Health Check:** https://naqsh-api.onrender.com/api/health

## Key Features

### 1. Home Page
- Premium fashion-focused landing page.
- Featured collections and product sections.
- Navigation to different sections of the website.

### 2. Product Collections
- Browse available fashion collections.
- Explore products through collection pages.
- View product information and details.

### 3. Product Details
- Dedicated product detail pages.
- Product information and shopping options.

### 4. Search
- Search interface for discovering products.

### 5. Shopping Bag
- Add products to the shopping bag.
- Review selected items.
- Update quantities and view shopping totals.

### 6. Wishlist
- Wishlist interface for keeping track of selected products.

### 7. Account
- Account section with configured Firebase authentication and related application features.

### 8. Additional Sections
- Lookbook for fashion inspiration.
- Atelier Journal for editorial content.
- Newsletter subscription form.
- Responsive navigation and footer.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| TypeScript | Type-safe application development |
| Vite | Development server and frontend build tool |
| Tailwind CSS | Styling and responsive layouts |
| Express.js | Backend API development |
| Node.js | Backend runtime environment |
| Firebase Authentication | Configured authentication functionality |
| Cloud Firestore | Cloud database services |
| Lucide React | Icons |
| Motion | Interface animations |
| Vercel | Frontend hosting |
| Render | Backend hosting |
| Git & GitHub | Version control and source code management |

## Project Architecture

NAQSH follows a full-stack architecture with three main parts:

**1. Frontend**

The frontend is developed using React, TypeScript, and Vite. It handles the user interface, navigation, product browsing, shopping bag, wishlist, and other customer-facing sections.

**2. Backend**

The backend is developed using Node.js and Express.js. It provides API endpoints for health checks, newsletter request validation, and checkout calculations.

**3. Database and Authentication**

Firebase services are used by the existing application for configured authentication and Firestore data functionality.

### Application Flow

1. A user opens the NAQSH website.
2. The React frontend displays the available pages and products.
3. The user interacts with the shopping interface.
4. Frontend API requests communicate with the Express backend where required.
5. Firebase provides the configured authentication and database functionality.
6. The backend validates supported requests and returns responses to the frontend.

## Folder Structure

```text
NAQSH/
│
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx
│   │   └── ProductCard.tsx
│   │
│   ├── context/
│   │   └── AtelierContext.tsx
│   │
│   ├── data/
│   │   └── seedData.ts
│   │
│   ├── lib/
│   │   ├── firebase.ts
│   │   └── seedDb.ts
│   │
│   ├── views/
│   │   ├── AccountView.tsx
│   │   ├── CollectionsView.tsx
│   │   ├── HomeView.tsx
│   │   ├── JournalView.tsx
│   │   ├── LookbookView.tsx
│   │   ├── ProductDetailView.tsx
│   │   ├── SearchView.tsx
│   │   ├── ShoppingBagView.tsx
│   │   └── WishlistView.tsx
│   │
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
│
├── server.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── firebase-applet-config.json
├── firestore.rules
├── render.yaml
├── vercel.json
├── .env.example
└── .gitignore
```

### Important Files and Their Responsibilities

| File/Folder | Description |
|---|---|
| `src/App.tsx` | Main application component |
| `src/main.tsx` | Frontend entry point |
| `src/components/` | Reusable interface components |
| `src/views/` | Individual website pages |
| `src/context/AtelierContext.tsx` | Shared application state and context |
| `src/data/seedData.ts` | Initial/sample application data |
| `src/lib/firebase.ts` | Firebase initialization and configuration |
| `src/lib/seedDb.ts` | Database seeding functionality |
| `src/types.ts` | TypeScript type definitions |
| `server.ts` | Express backend API |
| `package.json` | Project dependencies and scripts |
| `vite.config.ts` | Vite configuration |
| `firestore.rules` | Firestore security rules |
| `render.yaml` | Render backend deployment configuration |
| `vercel.json` | Vercel deployment configuration |

## Backend API Documentation

The Express backend runs separately from the React frontend.

### Base URL

```text
https://naqsh-api.onrender.com
```

### Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns API name and running status |
| GET | `/api/health` | Checks backend health |
| POST | `/api/gazette/subscribe` | Validates a newsletter email address |
| POST | `/api/checkout/validate` | Validates cart data and calculates checkout totals |

### Example Health Check

**Request:**

```http
GET /api/health
```

**Response:**

```json
{
  "status": "ok",
  "atelier": "NAQSH",
  "timestamp": "..."
}
```

### Newsletter Endpoint

The newsletter endpoint accepts an email address and validates its format.

**Endpoint:**

```http
POST /api/gazette/subscribe
```

### Checkout Validation Endpoint

The checkout endpoint accepts shopping cart information and calculates the subtotal, applicable promotional discount, and total.

**Endpoint:**

```http
POST /api/checkout/validate
```

The backend checks the submitted cart values and returns the calculated checkout information.

## Installation and Local Setup

Follow these steps to run the project on your computer.

### Prerequisites

Install the following software:

- Node.js (LTS version)
- npm
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Harshita-Baweja/NAQSH.git
```

### Step 2: Open the Project Folder

```bash
cd NAQSH
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

For local frontend-to-backend communication, add:

```env
VITE_API_URL=http://localhost:3000
```

Use the Firebase configuration belonging to the Firebase project connected to the application.

For the backend, configure the allowed frontend origins when required:

```env
ALLOWED_ORIGINS=http://localhost:5173
```

Do not upload private environment files or server credentials to GitHub.

### Step 5: Start the Frontend

```bash
npm run dev
```

The Vite development server normally runs at:

```text
http://localhost:5173
```

### Step 6: Start the Backend

Open another terminal in the project directory and run:

```bash
npm run dev:server
```

The backend normally runs at:

```text
http://localhost:3000
```

The frontend and backend can now run locally in separate terminals.

## Available npm Scripts

| Command | Purpose |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the frontend development server |
| `npm run dev:server` | Starts the backend development server |
| `npm run build` | Checks TypeScript and builds the frontend |
| `npm run build:server` | Builds the backend |
| `npm start` | Starts the built backend |
| `npm run preview` | Previews the production frontend build |
| `npm run lint` | Runs the TypeScript check |

## Deployment

The project is deployed using two hosting platforms.

### Frontend Deployment – Vercel

The React frontend is hosted on Vercel.

Deployment configuration:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`

The frontend communicates with the deployed Express API using the configured API URL.

### Backend Deployment – Render

The Express backend is hosted on Render.

Deployment configuration:

- Runtime: Node.js
- Build command: `npm install && npm run build:server`
- Start command: `npm start`
- Health check path: `/api/health`
- Environment variable: `ALLOWED_ORIGINS`

## Important Notes and Limitations

- The newsletter endpoint currently validates and acknowledges an email address. It does not yet store newsletter subscribers or send emails.
- Checkout calculations are implemented as a demonstration API. A real e-commerce system must retrieve product prices from a trusted server-side product catalogue instead of trusting prices submitted by the browser.
- Firebase must be configured with the correct project settings.
- Firestore security rules should enforce appropriate access restrictions before using real customer accounts, wishlists, or order data.
- Private credentials, service-account keys, `.env` files, and customer information should never be committed to a public repository.

## Conclusion

NAQSH demonstrates the development and deployment of a full-stack fashion e-commerce application using modern web technologies.

The project brings together a React and TypeScript frontend, an Express.js backend, Firebase services, and cloud deployment through Vercel and Render.

It provides practical exposure to frontend development, backend API development, database integration, version control, environment configuration, and production deployment.