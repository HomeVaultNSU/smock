import { authService } from '../services/auth.js';

class Router {
  constructor() {
    this.routes = new Map();
    this.currentRoute = null;
    this.isNavigating = false;
    this.beforeRouteHandlers = [];
    this.afterRouteHandlers = [];
  }

  init() {
    // Handle browser navigation
    window.addEventListener('popstate', (e) => {
      this.handlePopState(e.state);
    });

    // Handle route links
    document.addEventListener('click', (e) => {
      this.handleLinkClick(e);
    });

    // Initial route
    this.navigate(this.getCurrentPath(), { replace: true });
  }

  register(path, handler, options = {}) {
    this.routes.set(path, {
      handler,
      requiresAuth: options.requiresAuth || false,
      title: options.title || 'SMock Platform'
    });
  }

  async navigate(path, options = {}) {
    if (this.isNavigating) return;
    
    try {
      this.isNavigating = true;
      
      // Run before route handlers
      for (const handler of this.beforeRouteHandlers) {
        await handler(path, this.currentRoute);
      }

      const route = this.routes.get(path) || this.routes.get('/404');
      
      if (!route) {
        console.error(`No route found for path: ${path}`);
        return;
      }

      // Check authentication
      if (route.requiresAuth && !authService.isUserAuthenticated()) {
        this.navigate('/login', { replace: true });
        return;
      }

      // Update browser history
      if (!options.replace) {
        history.pushState({ path }, route.title, path);
      } else {
        history.replaceState({ path }, route.title, path);
      }

      // Update document title
      document.title = route.title;

      // Execute route handler
      await route.handler(path);
      
      this.currentRoute = path;

      // Run after route handlers
      for (const handler of this.afterRouteHandlers) {
        await handler(path);
      }

    } catch (error) {
      console.error('Navigation error:', error);
      this.showError('Navigation failed. Please try again.');
    } finally {
      this.isNavigating = false;
    }
  }

  async handlePopState(state) {
    const path = state?.path || this.getCurrentPath();
    await this.navigate(path, { replace: true });
  }

  handleLinkClick(event) {
    const link = event.target.closest('[data-route]');
    if (!link) return;

    event.preventDefault();
    const route = link.getAttribute('data-route');
    const path = route.startsWith('/') ? route : `/${route}`;
    this.navigate(path);
  }

  getCurrentPath() {
    return window.location.pathname || '/';
  }

  beforeRoute(handler) {
    this.beforeRouteHandlers.push(handler);
  }

  afterRoute(handler) {
    this.afterRouteHandlers.push(handler);
  }

  // Utility methods for common navigation patterns
  goBack() {
    window.history.back();
  }

  redirect(path) {
    this.navigate(path, { replace: true });
  }

  refresh() {
    this.navigate(this.currentRoute, { replace: true });
  }

  // Error handling
  showError(message) {
    // This would integrate with a toast notification system
    console.error('Router error:', message);
  }

  // Route guards
  requireAuth() {
    return (path, currentRoute) => {
      if (!authService.isUserAuthenticated()) {
        throw new Error('Authentication required');
      }
    };
  }

  requireNoAuth() {
    return (path, currentRoute) => {
      if (authService.isUserAuthenticated()) {
        this.redirect('/dashboard');
      }
    };
  }
}

// Create singleton instance
export const router = new Router();
