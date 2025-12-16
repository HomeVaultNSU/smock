# SMock Platform - Local Development Guide

## Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Quick Start

1. **Navigate to the project directory:**
   ```bash
   cd "d:\Work\NSU\4course\7sem\ТЕХПРЕД\smock"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The application will automatically open at `http://localhost:3000`
   - Or manually navigate to the URL shown in the terminal

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Code linting
npm run lint
npm run lint:fix

# Code formatting
npm run format
```

## Testing the Application

### 1. **Initial Setup Test**
- When you first open the application, you should see the welcome page
- The database will be automatically initialized in your browser
- No registration required for initial testing

### 2. **User Registration Flow**
1. Click "Get Started" or navigate to `/register`
2. Fill in the registration form:
   - Email: `test@example.com`
   - Password: `password123`
   - First Name: `John`
   - Last Name: `Doe`
3. Submit the form to create an account

### 3. **Login Flow**
1. Navigate to `/login`
2. Use the credentials you created during registration
3. You should be redirected to the dashboard

### 4. **Navigation Test**
- Test the responsive navigation menu
- Try resizing the browser window to test mobile navigation
- Navigate between different pages using the menu

### 5. **Database Persistence Test**
1. Register a user and login
2. Refresh the page
3. The user should remain logged in (session persistence)
4. Open browser dev tools → Application → Local Storage to see stored data

## Development Tools

### Browser Developer Tools
1. **Open Dev Tools** (F12 or right-click → Inspect)
2. **Console Tab**: View application logs and errors
3. **Application Tab**: 
   - Local Storage: View session data and user information
   - IndexedDB: View SQLite database tables
4. **Network Tab**: Monitor API calls and resource loading

### Database Inspection
The SQLite database runs entirely in your browser using sql.js:
- Data is stored in browser's IndexedDB
- You can inspect tables using browser dev tools
- Data persists between browser sessions

### Hot Reload Development
- File changes automatically reload the page
- CSS changes apply instantly without full page reload
- JavaScript changes require page refresh

## Testing Different User Flows

### Register Multiple Users
```javascript
// Test user accounts you can create:
User 1: interviewer@test.com / password123
User 2: interviewee@test.com / password123
User 3: admin@test.com / password123
```

### Test Responsive Design
1. Open Chrome Dev Tools
2. Click the device toggle button (or Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile: 375x667 (iPhone)
   - Tablet: 768x1024 (iPad)
   - Desktop: 1920x1080

## Common Issues & Solutions

### Port Already in Use
```bash
# If port 3000 is busy, Vite will automatically try port 3001, 3002, etc.
# Or specify a different port:
npm run dev -- --port 3001
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Browser Cache Issues
```bash
# Hard refresh in browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# Or clear browser data for localhost:3000
```

### SQLite Database Reset
```javascript
// Open browser console and run:
localStorage.clear();
indexedDB.deleteDatabase('smock-db');
// Then refresh the page
```

## Performance Testing

### Lighthouse Audit
1. Open Chrome Dev Tools
2. Go to "Lighthouse" tab
3. Run audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

### Network Throttling
1. Open Chrome Dev Tools → Network tab
2. Change throttling to "Slow 3G" or "Fast 3G"
3. Test application performance on slow connections

## Debugging Tips

### Console Logging
The application includes comprehensive logging:
```javascript
// Check these in browser console:
console.log('User authenticated:', authService.isUserAuthenticated());
console.log('Current user:', authService.getCurrentUser());
console.log('Database tables:', database.getAllTables());
```

### Error Tracking
- Errors are automatically logged to browser console
- Check the "Application → Local Storage → smock_error_logs" for error history
- Toast notifications show user-friendly error messages

### Network Monitoring
- All API calls (when implemented) will appear in Network tab
- SQLite operations happen locally, so no network requests for database

## Next Development Steps

After confirming the foundation works:

1. **Implement User Registration Components** (Phase 3)
2. **Build Interview Marketplace** (Phase 4)
3. **Add Real-time Chat** (Phase 5)
4. **Integrate Payment System** (Phase 6)
5. **Implement Rating System** (Phase 7)

## Production Build Testing

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The production build will be optimized and minified, ready for deployment to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

---

**Need Help?** Check the browser console for detailed error messages and refer to the constitution principles for code quality standards.
