# Help Study Abroad - Frontend Technical Assessment

A modern, responsive admin dashboard built with **Next.js 14**, **Material-UI**, and **Zustand** for state management. This application demonstrates best practices in React development, state management, performance optimization, and API integration.

## 🚀 Features

### Authentication
- ✅ Admin login using DummyJSON API
- ✅ Protected routes with authentication middleware
- ✅ Token-based session management with Zustand
- ✅ Persistent login state using localStorage
- ✅ Secure logout functionality

### Users Management
- ✅ Paginated user list with responsive table
- ✅ Real-time search functionality (debounced)
- ✅ Detailed user profile pages
- ✅ Client-side caching for improved performance
- ✅ Dynamic routing for user details

### Products Catalog
- ✅ Grid-based product display
- ✅ Advanced filtering (search + category)
- ✅ Server-side pagination
- ✅ Image carousel on product detail pages
- ✅ Category dropdown with all available categories
- ✅ Product ratings and stock information

### Performance Optimizations
- ✅ React.memo for component memoization
- ✅ useCallback and useMemo hooks
- ✅ Debounced search inputs
- ✅ Client-side caching with Zustand
- ✅ API-side pagination
- ✅ Lazy loading and code splitting

### UI/UX
- ✅ Fully responsive Material-UI design
- ✅ Mobile-friendly navigation drawer
- ✅ Loading states and error handling
- ✅ Smooth transitions and hover effects
- ✅ Accessible components with ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI) v5
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **API**: DummyJSON REST API
- **Styling**: Emotion (MUI's CSS-in-JS)

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd help-study-abroad-assessment
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

> For production, generate a secure secret using:
> ```bash
> openssl rand -base64 32
> ```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open (http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 🔐 Login Credentials

Use these DummyJSON test credentials:

- **Username**: `emilys`
- **Password**: `emilyspass`

Other available test users: `michaelw`, `sophiab`, `jamesd` (password format: `{username}pass`)

## 📁 Project Structure

```
help-study-abroad-assessment/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts          # NextAuth configuration
│   ├── dashboard/
│   │   ├── layout.tsx                # Dashboard layout with nav
│   │   ├── page.tsx                  # Dashboard home
│   │   ├── users/
│   │   │   └── page.tsx             # Users list page
│   │   └── products/
│   │       └── page.tsx             # Products list page
│   ├── users/
│   │   └── [id]/
│   │       └── page.tsx             # User detail page
│   ├── products/
│   │   └── [id]/
│   │       └── page.tsx             # Product detail page
│   ├── login/
│   │   └── page.tsx                 # Login page
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home (redirects to login)
│   └── globals.css                  # Global styles
├── components/
│   └── ProtectedRoute.tsx          # Auth guard component
├── store/
│   ├── authStore.ts                # Authentication state
│   ├── usersStore.ts               # Users data state
│   └── productsStore.ts            # Products data state
├── theme.ts                        # MUI theme configuration
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 📝 API Endpoints Used

### Authentication
- `POST https://dummyjson.com/auth/login`

### Users
- `GET https://dummyjson.com/users?limit=10&skip=0`
- `GET https://dummyjson.com/users/search?q=...`
- `GET https://dummyjson.com/users/{id}`

### Products
- `GET https://dummyjson.com/products?limit=10&skip=0`
- `GET https://dummyjson.com/products/search?q=...`
- `GET https://dummyjson.com/products/category/{category}`
- `GET https://dummyjson.com/products/{id}`
- `GET https://dummyjson.com/products/categories`

## ✅ Completed Requirements

### Part 1: Frontend Development
- ✅ Authentication with NextAuth
- ✅ Users list with pagination and search
- ✅ Single user detail page
- ✅ Products list with pagination, search, and category filter
- ✅ Single product detail page with image carousel
- ✅ Protected routes

### Part 2: State Management
- ✅ Zustand stores for auth, users, and products
- ✅ Async actions for all API calls
- ✅ Documented reasoning for using Zustand

### Part 3: UI/UX & Optimization
- ✅ Complete Material-UI implementation
- ✅ Responsive design for all pages
- ✅ React.memo optimization
- ✅ useCallback and useMemo hooks
- ✅ API-side pagination
- ✅ Client-side caching with documented strategy
