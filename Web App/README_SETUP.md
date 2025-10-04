# Frontend Setup & Configuration Guide

## 🎨 Project Overview

A modern, scalable React task management application with:
- ✅ JWT-based authentication
- ✅ Protected routes
- ✅ CRUD operations for tasks
- ✅ Beautiful UI with olive green, cream, and black theme
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Form validation

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn
- Your backend API running (see API_DOCUMENTATION.md)

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Backend API
Open `src/contexts/AuthContext.tsx` and replace `YOUR_API_URL` with your actual backend URL:

```typescript
// Line 50 & 69
const response = await fetch('http://localhost:3000/auth/login', {
```

Replace with:
```typescript
const response = await fetch('https://your-backend-api.com/auth/login', {
```

### 3. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                   # Reusable UI components
│   └── ProtectedRoute.tsx    # Route protection HOC
├── contexts/
│   └── AuthContext.tsx       # Authentication state management
├── pages/
│   ├── Index.tsx            # Landing page
│   ├── auth/
│   │   ├── Login.tsx        # Login page
│   │   └── Signup.tsx       # Signup page
│   └── dashboard/
│       ├── Dashboard.tsx     # Dashboard layout
│       ├── DashboardHome.tsx # Dashboard overview
│       ├── Tasks.tsx        # Task management
│       └── Profile.tsx      # User profile
├── hooks/
│   └── use-toast.ts         # Toast notifications
├── lib/
│   └── utils.ts             # Utility functions
├── App.tsx                  # Main app component
└── index.css                # Design system & theme
```

## 🎨 Design System

The app uses a custom design system with semantic color tokens:

**Color Palette:**
- Primary: Olive Green (#6B7F39)
- Background: Cream (#F0EAD6)
- Text: Near Black (#1A1A1A)

All colors are HSL-based for easy theming. See `src/index.css` for the complete design tokens.

## 🔒 Authentication Flow

1. User visits landing page at `/`
2. Clicks "Get Started" or "Sign In"
3. Completes login/signup form with validation
4. Frontend sends credentials to backend API
5. Backend returns JWT token
6. Token stored in localStorage
7. User redirected to dashboard
8. Protected routes check for valid token

## 📝 Features

### Landing Page (/)
- Hero section with CTA buttons
- Feature cards
- Animated entrance

### Authentication (/auth/login, /auth/signup)
- Form validation with zod
- Error handling
- Password confirmation
- Animated UI

### Dashboard (/dashboard)
- Sidebar navigation
- Overview statistics
- Quick actions

### Tasks (/dashboard/tasks)
- Create, read, update, delete tasks
- Search/filter functionality
- Task status toggle
- Edit dialog
- Beautiful animations

### Profile (/dashboard/profile)
- View user information
- Update profile details
- Account statistics

## 🔧 Connecting to Your Backend

### Required Backend Endpoints

Your backend must implement these endpoints (see `API_DOCUMENTATION.md` for details):

**Authentication:**
- `POST /auth/signup`
- `POST /auth/login`

**Tasks:**
- `GET /tasks` (protected)
- `POST /tasks` (protected)
- `PUT /tasks/:id` (protected)
- `DELETE /tasks/:id` (protected)

**Profile:**
- `GET /profile` (protected)
- `PUT /profile` (protected)

### Adding Backend Integration

Currently, the app uses localStorage for demo purposes. To connect to your real backend:

1. Update API URLs in `src/contexts/AuthContext.tsx`
2. Implement actual API calls in the tasks page (`src/pages/dashboard/Tasks.tsx`)
3. Add token to all API requests:
   ```typescript
   headers: {
     'Authorization': `Bearer ${token}`,
     'Content-Type': 'application/json'
   }
   ```

## 🎯 Next Steps

1. **Backend Development:**
   - Build Node.js/Express or Python backend
   - Implement MongoDB connection
   - Add JWT authentication
   - Create CRUD endpoints (see API_DOCUMENTATION.md)

2. **API Integration:**
   - Update frontend to call real API endpoints
   - Add error handling for network failures
   - Implement loading states

3. **Deployment:**
   - Frontend: Vercel, Netlify, or GitHub Pages
   - Backend: Heroku, Railway, Render
   - Database: MongoDB Atlas

4. **Testing:**
   - Test authentication flow
   - Test CRUD operations
   - Test protected routes
   - Mobile responsiveness

5. **Production Optimizations:**
   - Environment variables for API URLs
   - Error tracking (Sentry)
   - Analytics (Google Analytics)
   - Performance monitoring

## 🛠 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 📱 Responsive Design

The app is fully responsive:
- Desktop: Full sidebar navigation
- Tablet: Collapsible sidebar
- Mobile: Bottom navigation (future enhancement)

## 🎨 Customization

### Changing Colors
Edit `src/index.css` to modify the design system:
```css
:root {
  --primary: 75 40% 35%;    /* Olive green */
  --background: 45 30% 92%; /* Cream */
  --foreground: 0 0% 10%;   /* Black */
}
```

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in dashboard sidebar

## 🐛 Troubleshooting

**Issue:** "Cannot read property 'user' of null"
- Solution: Wrap component with AuthProvider in App.tsx

**Issue:** API requests fail
- Solution: Check CORS settings on backend
- Solution: Verify API URL is correct

**Issue:** Protected routes redirect to login
- Solution: Check token is stored in localStorage
- Solution: Verify token hasn't expired

## 📚 Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Radix UI** - Accessible components
- **React Hook Form** - Form handling
- **Zod** - Validation
- **React Router** - Navigation
- **Lucide React** - Icons

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)
- [JWT.io](https://jwt.io)
- [MongoDB](https://www.mongodb.com/docs)
- [Express.js](https://expressjs.com)

---

Built with ❤️ using React + Vite
