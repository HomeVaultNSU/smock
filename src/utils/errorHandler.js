class ErrorHandler {
  constructor() {
    this.errorCallbacks = [];
    this.init();
  }

  init() {
    // Global error handlers
    window.addEventListener('error', (event) => {
      this.handleError({
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        error: event.error
      });
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.handleError({
        message: 'Unhandled Promise Rejection',
        error: event.reason
      });
    });
  }

  handleError(errorInfo) {
    console.error('Error occurred:', errorInfo);
    
    // Log error details
    this.logError(errorInfo);
    
    // Notify registered callbacks
    this.errorCallbacks.forEach(callback => {
      try {
        callback(errorInfo);
      } catch (callbackError) {
        console.error('Error in error callback:', callbackError);
      }
    });

    // Show user-friendly error message
    this.showUserError(errorInfo);
  }

  logError(errorInfo) {
    const errorLog = {
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      ...errorInfo
    };

    // In a real application, send to error tracking service
    console.log('Error logged:', errorLog);
    
    // Store in localStorage for debugging
    this.storeErrorLog(errorLog);
  }

  storeErrorLog(errorLog) {
    try {
      const errors = this.getStoredErrors();
      errors.push(errorLog);
      
      // Keep only last 50 errors
      if (errors.length > 50) {
        errors.splice(0, errors.length - 50);
      }
      
      localStorage.setItem('smock_error_logs', JSON.stringify(errors));
    } catch (error) {
      console.error('Failed to store error log:', error);
    }
  }

  getStoredErrors() {
    try {
      const stored = localStorage.getItem('smock_error_logs');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  clearStoredErrors() {
    localStorage.removeItem('smock_error_logs');
  }

  showUserError(errorInfo) {
    const message = this.getUserFriendlyMessage(errorInfo);
    this.showToast(message, 'error');
  }

  getUserFriendlyMessage(errorInfo) {
    const { message, error } = errorInfo;
    
    // Map technical errors to user-friendly messages
    if (message?.includes('Failed to fetch')) {
      return 'Network connection failed. Please check your internet connection.';
    }
    
    if (message?.includes('Database') || error?.name === 'DatabaseError') {
      return 'Data operation failed. Your changes may not have been saved.';
    }
    
    if (message?.includes('Permission') || message?.includes('Unauthorized')) {
      return 'You do not have permission to perform this action.';
    }
    
    if (error?.name === 'ValidationError') {
      return error.message || 'Please check your input and try again.';
    }

    // Generic fallback
    return 'An unexpected error occurred. Please try again.';
  }

  showToast(message, type = 'error', duration = 5000) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Close notification">&times;</button>
      </div>
    `;

    // Auto-remove toast
    const timeoutId = setTimeout(() => {
      this.removeToast(toast);
    }, duration);

    // Manual close
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      clearTimeout(timeoutId);
      this.removeToast(toast);
    });

    toastContainer.appendChild(toast);
    
    // Trigger reflow for animation
    toast.offsetHeight;
    toast.classList.add('show');
  }

  removeToast(toast) {
    if (!toast.parentNode) return;
    
    toast.classList.add('removing');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }

  // Public API for manual error reporting
  reportError(message, details = {}) {
    this.handleError({
      message,
      error: new Error(message),
      ...details,
      manual: true
    });
  }

  reportWarning(message, details = {}) {
    console.warn('Warning:', message, details);
    this.showToast(message, 'warning');
  }

  reportSuccess(message) {
    this.showToast(message, 'success');
  }

  reportInfo(message) {
    this.showToast(message, 'info');
  }

  // Register callback for custom error handling
  onError(callback) {
    this.errorCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.errorCallbacks.indexOf(callback);
      if (index > -1) {
        this.errorCallbacks.splice(index, 1);
      }
    };
  }

  // Validation helper
  validateAndThrow(condition, message) {
    if (!condition) {
      const error = new Error(message);
      error.name = 'ValidationError';
      throw error;
    }
  }

  // Async error wrapper
  async wrapAsync(asyncFn, errorMessage = 'Operation failed') {
    try {
      return await asyncFn();
    } catch (error) {
      this.handleError({
        message: errorMessage,
        error,
        wrapped: true
      });
      throw error;
    }
  }
}

// Create singleton instance
export const errorHandler = new ErrorHandler();
