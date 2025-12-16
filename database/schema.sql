-- SMock Platform Database Schema
-- SQLite database schema for the mock interview platform

-- Users table for authentication and basic info
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT 1
);

-- User profiles with extended information and ratings
CREATE TABLE profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  interviewer_rating REAL DEFAULT 0.0,
  interviewee_rating REAL DEFAULT 0.0,
  interviewer_rating_count INTEGER DEFAULT 0,
  interviewee_rating_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Interview cards created by interviewers
CREATE TABLE interview_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  interviewer_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  topic TEXT NOT NULL,
  difficulty_level TEXT CHECK(difficulty_level IN ('beginner', 'intermediate', 'advanced')) NOT NULL,
  cost DECIMAL(10,2) NOT NULL,
  estimated_duration INTEGER, -- in minutes
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (interviewer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Deals created when interviewees select interview cards
CREATE TABLE deals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  interview_card_id INTEGER NOT NULL,
  interviewer_id INTEGER NOT NULL,
  interviewee_id INTEGER NOT NULL,
  status TEXT CHECK(status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')) DEFAULT 'pending',
  advance_payment DECIMAL(10,2),
  final_payment DECIMAL(10,2),
  total_cost DECIMAL(10,2) NOT NULL,
  scheduled_at DATETIME,
  completed_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (interview_card_id) REFERENCES interview_cards(id) ON DELETE CASCADE,
  FOREIGN KEY (interviewer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (interviewee_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Chat messages between deal participants
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  deal_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,
  content TEXT NOT NULL,
  message_type TEXT CHECK(message_type IN ('text', 'system', 'file')) DEFAULT 'text',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  read_at DATETIME,
  FOREIGN KEY (deal_id) REFERENCES deals(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);

-- User account balances for payments
CREATE TABLE balances (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL UNIQUE,
  amount DECIMAL(10,2) DEFAULT 0.00,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Payment transactions
CREATE TABLE payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  deal_id INTEGER,
  transaction_type TEXT CHECK(transaction_type IN ('deposit', 'advance', 'final', 'commission', 'refund')) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT CHECK(status IN ('pending', 'completed', 'failed', 'cancelled')) DEFAULT 'pending',
  payment_method TEXT,
  external_transaction_id TEXT,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (deal_id) REFERENCES deals(id) ON DELETE SET NULL
);

-- Ratings given by users to each other
CREATE TABLE ratings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  deal_id INTEGER NOT NULL,
  rater_id INTEGER NOT NULL,
  rated_user_id INTEGER NOT NULL,
  rating INTEGER CHECK(rating >= 1 AND rating <= 5) NOT NULL,
  rating_type TEXT CHECK(rating_type IN ('interviewer', 'interviewee')) NOT NULL,
  comment TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (deal_id) REFERENCES deals(id) ON DELETE CASCADE,
  FOREIGN KEY (rater_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (rated_user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(deal_id, rater_id, rating_type)
);

-- User sessions for authentication
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_interview_cards_interviewer ON interview_cards(interviewer_id);
CREATE INDEX idx_interview_cards_topic ON interview_cards(topic);
CREATE INDEX idx_interview_cards_difficulty ON interview_cards(difficulty_level);
CREATE INDEX idx_interview_cards_active ON interview_cards(is_active);
CREATE INDEX idx_deals_interviewer ON deals(interviewer_id);
CREATE INDEX idx_deals_interviewee ON deals(interviewee_id);
CREATE INDEX idx_deals_status ON deals(status);
CREATE INDEX idx_messages_deal ON messages(deal_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_deal ON payments(deal_id);
CREATE INDEX idx_ratings_deal ON ratings(deal_id);
CREATE INDEX idx_ratings_rated_user ON ratings(rated_user_id);
CREATE INDEX idx_sessions_user ON sessions(user_id);
CREATE INDEX idx_sessions_expires ON sessions(expires_at);

-- Insert default platform settings
INSERT INTO users (id, email, password_hash) VALUES 
(0, 'system@smock.platform', '') 
ON CONFLICT(id) DO NOTHING;
