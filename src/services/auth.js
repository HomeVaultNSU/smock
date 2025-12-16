import { database } from './database.js';
import { apiService } from './api.js';

class AuthService {
  constructor() {
    this.currentUser = null;
    this.isAuthenticated = false;
    this.sessionKey = 'smock_session';
  }

  async initialize() {
    // Check for existing session
    const session = this.getStoredSession();
    if (session && session.expiresAt > Date.now()) {
      try {
        await this.validateSession(session.token);
      } catch (error) {
        this.clearSession();
      }
    }
  }

  async register(userData) {
    const { email, password, firstName, lastName } = userData;
    
    // Validate input
    this.validateEmail(email);
    this.validatePassword(password);
    this.validateName(firstName, 'First name');
    this.validateName(lastName, 'Last name');

    try {
      // Check if user already exists
      const existingUser = database.findOne('users', 'email = ?', [email]);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password (simple hash for demo - use bcrypt in production)
      const passwordHash = await this.hashPassword(password);

      // Create user
      const userId = database.insert('users', {
        email,
        password_hash: passwordHash,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_active: 1
      });

      // Create profile
      database.insert('profiles', {
        user_id: userId,
        first_name: firstName,
        last_name: lastName,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

      // Create balance record
      database.insert('balances', {
        user_id: userId,
        amount: 0.00,
        updated_at: new Date().toISOString()
      });

      return { success: true, message: 'Account created successfully' };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async login(email, password) {
    this.validateEmail(email);
    
    if (!password) {
      throw new Error('Password is required');
    }

    try {
      // Find user
      const user = database.findOne('users', 'email = ? AND is_active = 1', [email]);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Verify password
      const isValidPassword = await this.verifyPassword(password, user.password_hash);
      if (!isValidPassword) {
        throw new Error('Invalid email or password');
      }

      // Create session
      const sessionToken = this.generateSessionToken();
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

      database.insert('sessions', {
        id: sessionToken,
        user_id: user.id,
        expires_at: expiresAt.toISOString(),
        created_at: new Date().toISOString()
      });

      // Store session
      this.storeSession({
        token: sessionToken,
        userId: user.id,
        expiresAt: expiresAt.getTime()
      });

      // Set current user
      await this.loadCurrentUser(user.id);
      
      apiService.setAuthToken(sessionToken);
      
      return { 
        success: true, 
        user: this.currentUser,
        message: 'Login successful' 
      };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async logout() {
    try {
      const session = this.getStoredSession();
      if (session) {
        // Remove session from database
        database.delete('sessions', 'id = ?', [session.token]);
      }
      
      this.clearSession();
      apiService.setAuthToken(null);
      
      return { success: true, message: 'Logged out successfully' };
    } catch (error) {
      console.error('Logout error:', error);
      // Clear local session even if database operation fails
      this.clearSession();
      apiService.setAuthToken(null);
      throw error;
    }
  }

  async validateSession(token) {
    try {
      const session = database.findOne('sessions', 'id = ? AND expires_at > ?', 
        [token, new Date().toISOString()]);
      
      if (!session) {
        throw new Error('Invalid or expired session');
      }

      await this.loadCurrentUser(session.user_id);
      this.isAuthenticated = true;
      
      return true;
    } catch (error) {
      this.clearSession();
      throw error;
    }
  }

  async loadCurrentUser(userId) {
    try {
      const user = database.findOne('users', 'id = ? AND is_active = 1', [userId]);
      if (!user) {
        throw new Error('User not found');
      }

      const profile = database.findOne('profiles', 'user_id = ?', [userId]);
      const balance = database.findOne('balances', 'user_id = ?', [userId]);

      this.currentUser = {
        id: user.id,
        email: user.email,
        profile: profile || {},
        balance: balance?.amount || 0.00,
        createdAt: user.created_at
      };

      this.isAuthenticated = true;
    } catch (error) {
      console.error('Failed to load current user:', error);
      throw error;
    }
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isUserAuthenticated() {
    return this.isAuthenticated && this.currentUser !== null;
  }

  // Password utilities
  async hashPassword(password) {
    // Simple hash for demo - use bcrypt in production
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'smock_salt');
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async verifyPassword(password, hash) {
    const hashedInput = await this.hashPassword(password);
    return hashedInput === hash;
  }

  generateSessionToken() {
    return crypto.randomUUID() + '_' + Date.now();
  }

  // Session management
  storeSession(session) {
    localStorage.setItem(this.sessionKey, JSON.stringify(session));
  }

  getStoredSession() {
    try {
      const stored = localStorage.getItem(this.sessionKey);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  clearSession() {
    localStorage.removeItem(this.sessionKey);
    this.currentUser = null;
    this.isAuthenticated = false;
  }

  // Validation utilities
  validateEmail(email) {
    if (!email || typeof email !== 'string') {
      throw new Error('Email is required');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Please enter a valid email address');
    }
  }

  validatePassword(password) {
    if (!password || typeof password !== 'string') {
      throw new Error('Password is required');
    }
    
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }
  }

  validateName(name, fieldName = 'Name') {
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      throw new Error(`${fieldName} must be at least 2 characters long`);
    }
  }

  // Clean up expired sessions periodically
  cleanupExpiredSessions() {
    try {
      database.delete('sessions', 'expires_at <= ?', [new Date().toISOString()]);
    } catch (error) {
      console.error('Failed to cleanup expired sessions:', error);
    }
  }
}

// Create singleton instance
export const authService = new AuthService();
