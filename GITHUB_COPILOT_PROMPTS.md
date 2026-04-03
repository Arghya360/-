# GitHub Copilot Prompts — Madhu Prangan Store
# Complete Prompt Library for Backend Integration

This file contains ready-to-use GitHub Copilot prompts for your project.
Paste these as comments in your file, then press Tab to let Copilot generate.

---

## HOW TO USE THESE PROMPTS

1. Open the target file in VS Code
2. Paste the prompt as a comment at the top of the file (or above the function)
3. Press Enter and wait — Copilot will suggest the code
4. Press Tab to accept, or Alt+] to see next suggestion
5. For Copilot Chat (Ctrl+I): paste the prompt directly into the chat

---

## SECTION 1 — API SERVICE CLASSES

### Prompt 1.1 — Generate any new service class
```
// GitHub Copilot: Generate a TypeScript API service class for managing [FEATURE NAME].
// Base URL comes from: import.meta.env.VITE_API_BASE_URL
// Auth token is stored in: localStorage.getItem("auth_token")
// Use the api helper from "@/lib/api" which already handles auth headers.
// Include these methods: getAll, getById, create, update, delete.
// Each method should return a typed Promise.
// Handle multipart file upload separately using api.upload().
```

### Prompt 1.2 — Add pagination to a service
```
// GitHub Copilot: Modify the productService.getAll() method to support pagination.
// Accept params: { page: number, limit: number, search?: string, category?: string }
// Build query string from params and append to the API URL.
// Return: { data: Product[], total: number, page: number, totalPages: number }
```

### Prompt 1.3 — Add retry logic to api.ts
```
// GitHub Copilot: Add a retry wrapper to the api.ts request function.
// If the request fails with a network error (not 4xx), retry up to 3 times.
// Wait 1 second between retries (exponential backoff: 1s, 2s, 4s).
// If all retries fail, throw the final error.
// Do not retry 401, 403, 404 or 422 errors.
```

---

## SECTION 2 — TYPESCRIPT MODELS / INTERFACES

### Prompt 2.1 — Generate a model from a description
```
// GitHub Copilot: Create a TypeScript interface for a [MODEL NAME] with these fields:
// - id: string (UUID)
// - name: string
// - name_bn: string (Bengali name)
// - description: string
// - price: number
// - original_price: number
// - image_url: string
// - is_active: boolean
// - created_at: string (ISO date)
// Also create a [MODEL NAME]FormData type that omits id and created_at.
// Export both interfaces.
```

### Prompt 2.2 — Generate API response wrapper types
```
// GitHub Copilot: Create TypeScript types for standard API responses.
// ApiResponse<T>: { data: T, message: string, success: boolean }
// PaginatedResponse<T>: { data: T[], total: number, page: number, limit: number, totalPages: number }
// ApiError: { message: string, errors?: Record<string, string[]>, status: number }
// Export all types from this file.
```

---

## SECTION 3 — REACT HOOKS WITH TANSTACK QUERY

### Prompt 3.1 — Generate a data-fetching hook
```
// GitHub Copilot: Create a custom React hook called useProducts using @tanstack/react-query.
// Import productService from "@/services/productService".
// Use useQuery with queryKey: ["products"].
// Fetch data using productService.getAll().
// Return: { products, isLoading, error, refetch }
// Also create useMutation hooks for: createProduct, updateProduct, deleteProduct.
// Each mutation should invalidate the ["products"] query on success.
// Show toast.success on success and toast.error on error using "sonner".
```

### Prompt 3.2 — Generate auth hook
```
// GitHub Copilot: The useAuth hook in src/hooks/useAuth.tsx manages authentication.
// It uses AuthContext with: user, isAdmin, loading, signIn, signUp, signOut.
// signIn calls authService.login() and stores the JWT token in localStorage("auth_token").
// signOut calls authService.logout() and clears the token and user state.
// On mount, it calls authService.getProfile() if a token exists, to restore session.
// Add a function: updateProfile(data) that calls userService.updateProfile() and updates user state.
```

### Prompt 3.3 — Hook with filters and search
```
// GitHub Copilot: Create a useFilteredProducts hook that:
// - Accepts: { search: string, category: string, minPrice: number, maxPrice: number }
// - Fetches all products using productService.getAll()
// - Filters client-side by search (name contains), category (exact match), price range
// - Returns: { products: Product[], isLoading, error }
// - Uses useMemo to avoid re-filtering on every render
// - Debounces the search filter by 300ms using useCallback
```

---

## SECTION 4 — ADMIN PAGE COMPONENTS

### Prompt 4.1 — Generate a full admin CRUD page
```
// GitHub Copilot: Create a React admin page component for managing [FEATURE].
// Import the service from "@/services/[feature]Service".
// Use useState for: items list, search string, dialog open state, editing item, form data.
// On mount, call service.getAll() and store results in state.
// Show a table with columns appropriate for [FEATURE].
// Add a Dialog with a form to create/edit items.
// Include: Add button (opens empty dialog), Edit button per row (opens filled dialog), Delete button per row.
// Use toast.success/toast.error from "sonner" for feedback.
// Show a loading spinner while data loads.
// Style using shadcn/ui components: Card, Button, Input, Dialog, Badge, Switch.
```

### Prompt 4.2 — Generate image upload component
```
// GitHub Copilot: Create a React component called ImageUploader.
// Props: { onUpload: (file: File) => void, currentImageUrl?: string }
// Show a dashed border drop zone with an upload icon.
// Support drag-and-drop and click-to-browse.
// Show image preview when a file is selected or currentImageUrl is provided.
// Validate: only accept image files (image/*), max size 5MB.
// Show error toast using "sonner" if file is invalid.
// Show a loading spinner while upload is in progress.
```

### Prompt 4.3 — Generate dashboard stats cards
```
// GitHub Copilot: Create a DashboardStats component.
// Props: { stats: DashboardStats } where DashboardStats has:
//   revenue, orders, customers, pending, low_stock, growth_percent (all numbers)
// Render 6 stat cards in a responsive grid (1 col mobile, 2 col tablet, 3 col desktop).
// Each card: icon, label, formatted value.
// Use lucide-react icons: DollarSign, ShoppingCart, Users, Clock, AlertTriangle, TrendingUp.
// Format revenue with ৳ currency symbol and toLocaleString().
// Animate cards on mount using framer-motion (fade + slide up).
```

---

## SECTION 5 — PRODUCT DISPLAY (PUBLIC PAGES)

### Prompt 5.1 — Product card component
```
// GitHub Copilot: Update the ProductCard component in src/components/ProductCard.tsx.
// It currently uses local static data. Modify it to accept a Product prop from "@/models/Product".
// Product has: id, name, name_bn, price, original_price, discount, stock, image_url, rating, reviews.
// Show: product image (use image_url, fallback to placeholder), name, name_bn, price with discount badge.
// Show "Out of Stock" badge if stock === 0 and disable the Add to Cart button.
// The Add to Cart button should call useCartStore's addItem action.
// Calculate and display discount percentage: Math.round((1 - price/original_price) * 100).
```

### Prompt 5.2 — Shop page with API data
```
// GitHub Copilot: Update the Shop page (src/pages/Shop.tsx) to fetch products from the API.
// Replace the static import of products from "@/data/products" with productService.getAll().
// Use useState for: products, categories, selectedCategory, searchQuery, loading.
// On mount, fetch both products and categories in parallel using Promise.all.
// Show a skeleton loading grid while data loads (8 skeleton cards).
// Filter products by selectedCategory and searchQuery client-side.
// Show a "No products found" message if filtered list is empty.
// Keep all existing UI styling.
```

---

## SECTION 6 — AUTHENTICATION UI

### Prompt 6.1 — User login page
```
// GitHub Copilot: Create a UserLogin page component at src/pages/Login.tsx.
// Use useAuth() hook for signIn function.
// Form fields: email (type=email), password (type=password).
// On submit: call signIn(email, password), show loading state on button.
// If error: show toast.error with the error message.
// If success: navigate to "/" (home page) using useNavigate.
// Add a link to the Register page.
// Style: centered card, logo at top, clean form with icons (Mail, Lock from lucide-react).
```

### Prompt 6.2 — User registration page
```
// GitHub Copilot: Create a UserRegister page component at src/pages/Register.tsx.
// Use useAuth() hook for signUp function.
// Form fields: name, email (type=email), password, confirmPassword.
// Validate: all fields required, password min 6 chars, passwords must match.
// Show inline validation errors below each field.
// On submit: call signUp(name, email, password), show loading state.
// If error: show toast.error. If success: navigate to "/" (home).
// Use react-hook-form + zod for validation.
```

### Prompt 6.3 — Protected route component
```
// GitHub Copilot: Create a ProtectedRoute component at src/components/ProtectedRoute.tsx.
// Props: { children: ReactNode, adminOnly?: boolean }
// Use useAuth() to get: user, isAdmin, loading.
// If loading: show a centered spinner.
// If not logged in: redirect to "/login" using <Navigate>.
// If adminOnly is true and user is not admin: redirect to "/" with toast.error("Access denied").
// Otherwise: render children.
// Use this component to wrap protected routes in App.tsx.
```

---

## SECTION 7 — USER PROFILE

### Prompt 7.1 — User profile page
```
// GitHub Copilot: Create a UserProfile page at src/pages/Profile.tsx.
// Use useAuth() for current user data.
// Show editable fields: name, email, phone.
// Use react-hook-form for the form, pre-filled with current user data.
// On save: call userService.updateProfile(data), show toast.success.
// Add avatar upload section: show current avatar or placeholder, click to upload new image.
// On avatar upload: call userService.uploadAvatar(file), update displayed image on success.
// Show order history section: call orderService.getMine() and display in a table.
```

---

## SECTION 8 — BACKEND API (Node.js/Express)

### Prompt 8.1 — Express route for products
```
// GitHub Copilot: Create an Express.js router for products at routes/products.js.
// Use middleware: authenticateToken (check Bearer JWT), isAdmin (check user.role === "admin").
// Routes:
//   GET    /  → Get all active products (public)
//   GET    /:id → Get single product by ID (public)
//   POST   /  → Create product (admin only)
//   PUT    /:id → Update product (admin only)
//   DELETE /:id → Delete product (admin only)
//   POST   /:id/image → Upload product image using multer (admin only)
// Use PostgreSQL with the "pg" package. Table name: products.
// Return JSON responses with { data, message } structure.
// Handle errors with try/catch and return appropriate HTTP status codes.
```

### Prompt 8.2 — JWT auth middleware
```
// GitHub Copilot: Create Express middleware in middleware/auth.js.
// authenticateToken: Reads Bearer token from Authorization header.
//   Verify with jwt.verify(token, process.env.JWT_SECRET).
//   Attach decoded user to req.user. Call next() if valid, return 401 if not.
// isAdmin: Check if req.user.role === "admin". Return 403 if not admin.
// Use jsonwebtoken package. Export both middleware functions.
```

### Prompt 8.3 — Auth routes (login/register)
```
// GitHub Copilot: Create Express auth routes at routes/auth.js.
// POST /register: Accept { name, email, password }.
//   Validate all fields. Hash password with bcrypt (saltRounds=10).
//   Insert user into "users" table with role="user".
//   Return JWT token and user object (without password).
// POST /login: Accept { email, password }.
//   Find user by email. Compare password with bcrypt.compare().
//   If valid: return { token, user }. If invalid: return 401.
// GET /me: Protected route. Return req.user data from database.
// Use jsonwebtoken, bcryptjs, and pg packages.
// JWT_SECRET from process.env.JWT_SECRET. Token expires in "7d".
```

### Prompt 8.4 — Image upload with multer
```
// GitHub Copilot: Configure multer for image uploads in middleware/upload.js.
// Storage: save to "uploads/" folder locally, OR use multer-s3 for AWS S3.
// File filter: only allow image/jpeg, image/png, image/webp.
// Max file size: 5MB.
// Filename: use Date.now() + original extension to avoid conflicts.
// Export: upload (single file middleware), and a helper getPublicUrl(filename) 
// that returns the full public URL for the uploaded file.
// Use environment variable STORAGE_TYPE to switch between "local" and "s3".
```

---

## SECTION 9 — COPILOT CHAT PROMPTS (Ctrl+I in VS Code)

Copy these directly into Copilot Chat:

### Chat Prompt A — Full service generation
```
I have a React TypeScript project for an e-commerce store called Madhu Prangan.
I have an API client at src/lib/api.ts with methods: get, post, put, patch, delete, upload.
Generate a complete TypeScript service file for [FEATURE] that:
1. Imports the api helper
2. Has proper TypeScript types for all parameters and return values
3. Includes CRUD operations + any domain-specific methods
4. Adds JSDoc comments for each method
5. Exports as a named object (e.g., productService)
```

### Chat Prompt B — Fix a broken admin page
```
This admin page currently imports supabase and calls supabase.from("table").select("*").
Replace ALL supabase calls with equivalent REST API calls using our api helper.
The api helper is at src/lib/api.ts and has: api.get(path), api.post(path, body), 
api.put(path, body), api.patch(path, body), api.delete(path).
Assume the backend follows REST conventions:
  GET /api/[resource] → list
  GET /api/[resource]/:id → single
  POST /api/[resource] → create
  PUT /api/[resource]/:id → update
  DELETE /api/[resource]/:id → delete
Keep all UI code identical. Only change the data fetching logic.
```

### Chat Prompt C — Generate backend schema
```
I'm building a backend for a Bangladeshi honey e-commerce store.
Generate a complete PostgreSQL schema with these tables:
users, products, categories, orders, order_items, reviews, coupons.
Include: proper data types, foreign keys, indexes, created_at/updated_at timestamps.
Also generate the SQL to create an admin user with role='admin'.
Make it compatible with Node.js + pg package.
```

### Chat Prompt D — Copilot for Android (Kotlin)
```
I have a React web frontend for Madhu Prangan Store that connects to a REST API.
The API base URL is http://your-backend.com/api.
Generate an Android (Kotlin) equivalent using:
- Retrofit2 for HTTP calls
- Gson for JSON parsing  
- MVVM architecture with ViewModel + LiveData
- Coroutines for async operations
Generate: ApiService interface, Product data class, ProductRepository, ProductViewModel.
Match the same endpoint structure as the web frontend.
```

---

## SECTION 10 — .gitignore additions

Add these to your .gitignore:
```
.env
.env.local
.env.production
node_modules/
dist/
uploads/
*.log
```

---

## QUICK REFERENCE — API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/login | Public | Login → {token, user} |
| POST | /api/auth/register | Public | Register → {token, user} |
| GET | /api/auth/me | Bearer | Current user profile |
| GET | /api/products | Public | All active products |
| GET | /api/products/:id | Public | Single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |
| POST | /api/products/:id/image | Admin | Upload image |
| GET | /api/categories | Public | All categories |
| POST | /api/categories | Admin | Create category |
| GET | /api/orders | Admin | All orders |
| GET | /api/orders/mine | Bearer | My orders |
| POST | /api/orders | Bearer | Place order |
| PATCH | /api/orders/:id/status | Admin | Update status |
| PATCH | /api/orders/:id/tracking | Admin | Update tracking |
| GET | /api/users | Admin | All users |
| GET | /api/users/me | Bearer | My profile |
| PATCH | /api/users/me | Bearer | Update profile |
| POST | /api/users/me/avatar | Bearer | Upload avatar |
| PATCH | /api/users/:id/block | Admin | Block/unblock user |
| GET | /api/admin/dashboard | Admin | Dashboard stats |
