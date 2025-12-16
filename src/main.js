// SMock Platform - Mock Interview Application
console.log('Starting SMock application...');

class SMockApp {
  constructor() {
    this.container = document.getElementById('app');
    this.currentUser = this.getCurrentUser();
    this.currentPage = 'home';
  }

  async initialize() {
    try {
      console.log('Initializing SMock platform...');
      
      // Hide loading indicator
      const loading = document.getElementById('loading');
      if (loading) loading.style.display = 'none';
      
      // Add additional CSS for interview cards
      this.addInterviewCardStyles();
      
      // Initialize demo data for testing
      this.initializeDemoData();
      
      this.renderApplication();
      this.setupNavigation();
      
      console.log('SMock platform initialized successfully');
      
    } catch (error) {
      console.error('SMock initialization failed:', error);
      this.showError(error);
    }
  }

  addInterviewCardStyles() {
    const existingStyles = document.getElementById('interview-card-styles');
    if (existingStyles) return; // Already added

    const style = document.createElement('style');
    style.id = 'interview-card-styles';
    style.textContent = `
      .interview-description {
        word-wrap: break-word;
        word-break: break-word;
        overflow-wrap: break-word;
        hyphens: auto;
        line-height: 1.5;
        max-height: 4.5em; /* 3 lines max */
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        margin-bottom: 1rem;
      }
      
      .interview-title {
        word-wrap: break-word;
        word-break: break-word;
        overflow-wrap: break-word;
        line-height: 1.3;
        max-height: 2.6em; /* 2 lines max */
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        margin-bottom: 0.5rem;
      }
      
      .interview-card {
        word-wrap: break-word;
        overflow: hidden;
      }
      
      .card-content {
        padding: 1rem;
        min-height: 0; /* Allow flex items to shrink */
      }
      
      .topic-tag {
        word-wrap: break-word;
        word-break: break-word;
        overflow-wrap: break-word;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        display: inline-block;
      }
    `;
    document.head.appendChild(style);
  }

  getCurrentUser() {
    try {
      const userData = localStorage.getItem('smock_current_user');
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  }

  getUsers() {
    try {
      const usersData = localStorage.getItem('smock_users');
      return usersData ? JSON.parse(usersData) : [];
    } catch {
      return [];
    }
  }

  renderApplication() {
    if (!this.currentUser) {
      this.renderLandingPage();
    } else {
      // Initialize demo data if user is logged in
      this.initializeDemoData();
      this.renderDashboard();
    }
  }

  goToHome() {
    // Always go to landing page regardless of authentication status
    this.renderLandingPage();
  }

  renderLandingPage() {
    this.container.innerHTML = `
      <header class="hero">
        <nav class="nav">
          <div class="nav-container">
            <div class="nav-brand">
              <h1><a href="#" onclick="app.goToHome(); return false;" style="text-decoration: none; color: inherit;">SMock</a></h1>
            </div>
            <div class="nav-menu">
              ${this.currentUser ? `
                <button class="btn btn--ghost" onclick="app.renderDashboard()">Панель</button>
                <button class="btn btn--primary" onclick="app.showProfile()">Профиль</button>
                <button class="btn btn--ghost" onclick="app.logout()">Выход</button>
              ` : `
                <button class="btn btn--ghost" onclick="app.showLogin()">Войти</button>
                <button class="btn btn--primary" onclick="app.showRegister()">Регистрация</button>
              `}
            </div>
          </div>
        </nav>
        
        <section class="hero-content">
          <h1 class="hero-title">Практикуйте собеседования с профессионалами индустрии</h1>
          <p class="hero-subtitle">
            Получайте персонализированную обратную связь, развивайте уверенность и получите работу мечты с нашими экспертными интервьюерами.
          </p>
          <div class="hero-actions">
            <button class="btn btn--primary btn--large" onclick="app.showRegister()">
              Начать практику сегодня
            </button>
            <button class="btn btn--ghost btn--large" onclick="app.showMarketplace()">
              Посмотреть интервьюеров
            </button>
          </div>
        </section>
      </header>

      <main class="main-content">
        <!-- Why Choose SMock Section -->
        <section class="why-smock">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">Почему выбирают SMock?</h2>
              <p class="section-subtitle">Ваш путь к успешной карьере начинается здесь</p>
            </div>
            
            <div class="features-grid">
              <div class="feature-card feature-card--premium">
                <div class="feature-header">
                  <div class="feature-icon feature-icon--gradient">
                    <span class="icon">★</span>
                  </div>
                  <h3>Экспертные интервьюеры</h3>
                </div>
                <p class="feature-description">
                  Практикуйтесь с профессионалами из ведущих IT-компаний России. 
                  Получите настоящие инсайты от тех, кто проводит собеседования в Яндекс, ВК, Сбер и других топовых организациях.
                </p>
                <div class="feature-highlights">
                  <span class="highlight">✓ Опыт в крупных компаниях</span>
                  <span class="highlight">✓ Актуальные знания рынка</span>
                  <span class="highlight">✓ Персональный подход</span>
                </div>
              </div>

              <div class="feature-card feature-card--premium">
                <div class="feature-header">
                  <div class="feature-icon feature-icon--gradient">
                    <span class="icon">♦</span>
                  </div>
                  <h3>Реальные сценарии</h3>
                </div>
                <p class="feature-description">
                  Максимально приближенный к настоящим собеседованиям опыт. 
                  Отрабатывайте технические задачи, поведенческие вопросы и системное проектирование в реалистичной обстановке.
                </p>
                <div class="feature-types">
                  <span class="type">Алгоритмы и структуры данных</span>
                  <span class="type">Поведенческие интервью</span>
                  <span class="type">System Design</span>
                  <span class="type">Code Review</span>
                </div>
              </div>

              <div class="feature-card feature-card--premium">
                <div class="feature-header">
                  <div class="feature-icon feature-icon--gradient">
                    <span class="icon">₽</span>
                  </div>
                  <h3>Честные цены</h3>
                </div>
                <p class="feature-description">
                  Прозрачная система ценообразования без скрытых комиссий и доплат. 
                  Платите справедливую цену за качественную подготовку к собеседованию.
                </p>
                <div class="feature-pricing">
                  <span class="price-range">От ₽2,500</span>
                  <span class="price-note">за сессию</span>
                  <div class="price-features">
                    <span class="price-feature">Без доплат</span>
                    <span class="price-feature">Гарантия качества</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Success Stories -->
            <div class="success-stories">
              <h3 class="stories-title">Истории успеха наших студентов</h3>
              <div class="stories-grid">
                <div class="story-card">
                  <div class="story-quote">"Благодаря SMock получил оффер в Яндекс через 2 недели практики!"</div>
                  <div class="story-author">
                    <span class="name">Алексей К.</span>
                    <span class="role">Senior Frontend Developer</span>
                  </div>
                </div>
                <div class="story-card">
                  <div class="story-quote">"Системный дизайн казался невозможным, но экспертная помощь изменила всё"</div>
                  <div class="story-author">
                    <span class="name">Мария С.</span>
                    <span class="role">Staff Engineer</span>
                  </div>
                </div>
                <div class="story-card">
                  <div class="story-quote">"Поведенческие интервью больше не стресс, а возможность показать себя"</div>
                  <div class="story-author">
                    <span class="name">Дмитрий В.</span>
                    <span class="role">Engineering Manager</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="cta">
          <div class="container">
            <h2>Готовы блестяще пройти следующее собеседование?</h2>
            <p>Присоединяйтесь к тысячам профессионалов, которые улучшили свои навыки собеседования с SMock</p>
            <button class="btn btn--primary btn--large" onclick="app.showRegister()">
              Начать сейчас
            </button>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container">
          <p>&copy; 2025 SMock Platform. Практикуйте собеседования, получите работу мечты.</p>
        </div>
      </footer>
    `;
  }

  renderDashboard() {
    this.container.innerHTML = `
      <div class="dashboard-container">
        <header class="app-header">
          <nav class="nav">
            <div class="nav-container">
              <div class="nav-brand">
                <h1><a href="#" onclick="app.goToHome(); return false;" style="text-decoration: none; color: inherit;">SMock</a></h1>
              </div>
              <div class="nav-menu">
                <button class="btn btn--ghost" onclick="app.showMarketplace()">Биржа</button>
                <button class="btn btn--ghost" onclick="app.showProfile()">Профиль</button>
                <button class="btn btn--ghost notification-btn" onclick="app.showNotifications()" style="position: relative;">
                  🔔
                  <span class="notification-badge" style="display: none; position: absolute; top: 8px; right: 8px; background: #e74c3c; color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 10px; display: flex; align-items: center; justify-content: center; font-weight: bold;"></span>
                </button>
                <button class="btn btn--ghost" onclick="app.logout()">Выйти</button>
              </div>
            </div>
          </nav>
        </header>

        <main class="dashboard-main">
          <div class="container">
            <section class="dashboard-welcome">
              <h1>С возвращением, ${this.currentUser.username}!</h1>
              <p>Готовы к следующему пробному собеседованию?</p>
            </section>

            <section class="dashboard-stats">
              <div class="stats-grid">
                <div class="stat-card">
                  <h3>Пройденных интервью</h3>
                  <p class="stat-number">0</p>
                </div>
                <div class="stat-card">
                  <h3>Средний рейтинг</h3>
                  <p class="stat-number">-</p>
                </div>
                <div class="stat-card">
                  <h3>Баланс</h3>
                  <p class="stat-number">₽0.00</p>
                </div>
              </div>
            </section>

            <section class="dashboard-actions">
              <div class="action-cards">
                <div class="action-card">
                  <h3>Найти интервьюера</h3>
                  <p>Просмотрите доступных профессионалов и забронируйте сессию</p>
                  <button class="btn btn--primary" onclick="app.showMarketplace()">
                    Перейти на биржу
                  </button>
                </div>
                
                <div class="action-card">
                  <h3>Стать интервьюером</h3>
                  <p>Поделитесь экспертизой и зарабатывайте на проведении интервью</p>
                  <button class="btn btn--secondary" onclick="app.showInterviewerSignup()">
                    Подать заявку
                  </button>
                </div>
              </div>
            </section>

            <section class="recent-activity">
              <h2>Последняя активность</h2>
              <div class="activity-list">
                <p class="empty-state">Нет недавней активности. Забронируйте первое интервью чтобы начать!</p>
              </div>
            </section>
          </div>
        </main>
      </div>
    `;
    
    // Update notification badge after rendering
    setTimeout(() => this.updateNotificationBadge(), 100);
  }

  showLogin() {
    this.container.innerHTML = `
      <div class="auth-container">
        <div class="auth-wrapper">
          <div class="auth-card">
            <div class="auth-header">
              <h1>С возвращением</h1>
              <p>Войдите в свой аккаунт SMock для продолжения практики собеседований</p>
            </div>
            
            <form class="auth-form" onsubmit="app.handleLogin(event)">
              <div class="form-group">
                <label class="form-label" for="login-email">
                  <span class="label-text">Электронная почта</span>
                  <span class="label-required">*</span>
                </label>
                <input 
                  type="email" 
                  id="login-email" 
                  name="email" 
                  class="form-input"
                  placeholder="Введите ваш email"
                  required
                  autocomplete="email"
                >
              </div>
              
              <div class="form-group">
                <label class="form-label" for="login-password">
                  <span class="label-text">Пароль</span>
                  <span class="label-required">*</span>
                </label>
                <input 
                  type="password" 
                  id="login-password" 
                  name="password" 
                  class="form-input"
                  placeholder="Введите ваш пароль"
                  required
                  autocomplete="current-password"
                >
              </div>
              
              <div class="form-actions">
                <button type="submit" class="btn btn--primary btn--full">
                  <span class="btn-text">Войти</span>
                  <span class="btn-loader" style="display: none;">
                    <span class="spinner"></span>
                  </span>
                </button>
              </div>
            </form>
            
            <div class="auth-divider">
              <span>Нет аккаунта?</span>
            </div>
            
            <button class="btn btn--secondary btn--full" onclick="app.showRegister()">
              Создать новый аккаунт
            </button>
            
            <div class="auth-footer">
              <button class="btn-link" onclick="app.renderLandingPage()">
                ← Вернуться на главную
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  showRegister() {
    this.container.innerHTML = `
      <div class="auth-container">
        <div class="auth-wrapper">
          <div class="auth-card">
            <div class="auth-header">
              <h1>Присоединиться к SMock</h1>
              <p>Создайте аккаунт и начните практиковаться с профессионалами отрасли</p>
            </div>
            
            <form class="auth-form" onsubmit="app.handleRegister(event)">
              <div class="form-group">
                <label class="form-label" for="register-username">
                  <span class="label-text">Имя пользователя</span>
                  <span class="label-required">*</span>
                </label>
                <input 
                  type="text" 
                  id="register-username" 
                  name="username" 
                  class="form-input"
                  placeholder="Выберите уникальное имя пользователя"
                  required
                  autocomplete="username"
                  minlength="3"
                >
                <small class="form-help">Минимум 3 символа, только буквы и цифры</small>
              </div>
              
              <div class="form-group">
                <label class="form-label" for="register-email">
                  <span class="label-text">Электронная почта</span>
                  <span class="label-required">*</span>
                </label>
                <input 
                  type="email" 
                  id="register-email" 
                  name="email" 
                  class="form-input"
                  placeholder="Введите ваш email"
                  required
                  autocomplete="email"
                >
                <small class="form-help">Мы используем это для отправки подтверждений интервью</small>
              </div>
              
              <div class="form-group">
                <label class="form-label" for="register-password">
                  <span class="label-text">Пароль</span>
                  <span class="label-required">*</span>
                </label>
                <input 
                  type="password" 
                  id="register-password" 
                  name="password" 
                  class="form-input"
                  placeholder="Создайте надежный пароль"
                  required
                  autocomplete="new-password"
                  minlength="6"
                >
                <small class="form-help">Минимум 6 символов с буквами и цифрами</small>
              </div>
              
              <div class="form-group">
                <div class="checkbox-group">
                  <input type="checkbox" id="terms" name="terms" class="form-checkbox" required>
                  <label for="terms" class="checkbox-label">
                    Я соглашаюсь с <a href="#" class="link">Условиями обслуживания</a> и <a href="#" class="link">Политикой конфиденциальности</a>
                  </label>
                </div>
              </div>
              
              <div class="form-actions">
                <button type="submit" class="btn btn--primary btn--full">
                  <span class="btn-text">Создать аккаунт</span>
                  <span class="btn-loader" style="display: none;">
                    <span class="spinner"></span>
                  </span>
                </button>
              </div>
            </form>
            
            <div class="auth-divider">
              <span>Уже есть аккаунт?</span>
            </div>
            
            <button class="btn btn--secondary btn--full" onclick="app.showLogin()">
              Войти в существующий аккаунт
            </button>
            
            <div class="auth-footer">
              <button class="btn-link" onclick="app.renderLandingPage()">
                ← Вернуться на главную
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  async handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector('.btn-text');
    const btnLoader = submitButton.querySelector('.btn-loader');
    
    // Show loading state
    this.setLoadingState(submitButton, btnText, btnLoader, true);
    
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      // Simulate network delay for better UX
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simple mock authentication
      const users = JSON.parse(localStorage.getItem('smock_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        this.currentUser = user;
        localStorage.setItem('smock_current_user', JSON.stringify(user));
        
        // Initialize demo data for the logged in user
        this.initializeDemoData();
        
        this.renderDashboard();
      } else {
        this.showFormError(form, 'Неверный email или пароль. Проверьте данные и попробуйте снова.');
      }
    } catch (error) {
      this.showFormError(form, 'Ошибка входа: ' + error.message);
    } finally {
      this.setLoadingState(submitButton, btnText, btnLoader, false);
    }
  }

  async handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector('.btn-text');
    const btnLoader = submitButton.querySelector('.btn-loader');
    
    // Show loading state
    this.setLoadingState(submitButton, btnText, btnLoader, true);
    
    const formData = new FormData(form);
    const username = formData.get('username');
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      // Simulate network delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Basic validation
      if (username.length < 3) {
        throw new Error('Имя пользователя должно быть не менее 3 символов');
      }
      
      if (password.length < 6) {
        throw new Error('Пароль должен содержать не менее 6 символов');
      }
      
      if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        throw new Error('Имя пользователя может содержать только буквы, цифры и подчеркивания');
      }

      const users = JSON.parse(localStorage.getItem('smock_users') || '[]');
      
      // Check if user already exists
      if (users.find(u => u.email === email)) {
        throw new Error('Аккаунт с этим email уже существует');
      }
      
      if (users.find(u => u.username === username)) {
        throw new Error('Это имя пользователя уже занято');
      }

      // Create new user
      const newUser = {
        id: users.length + 1,
        username,
        email,
        password, // In real app, this would be hashed
        created_at: new Date().toISOString(),
        balance: 0,
        interviews_completed: 0
      };

      users.push(newUser);
      localStorage.setItem('smock_users', JSON.stringify(users));
      
      this.currentUser = newUser;
      localStorage.setItem('smock_current_user', JSON.stringify(newUser));
      
      // Show success message briefly before redirecting
      this.showFormSuccess(form, 'Аккаунт успешно создан! Перенаправляем на панель...');
      
      setTimeout(() => {
        this.renderDashboard();
      }, 1500);
      
    } catch (error) {
      this.showFormError(form, error.message);
    } finally {
      this.setLoadingState(submitButton, btnText, btnLoader, false);
    }
  }

  setLoadingState(button, textEl, loaderEl, loading) {
    if (loading) {
      button.disabled = true;
      textEl.style.opacity = '0';
      loaderEl.style.display = 'block';
    } else {
      button.disabled = false;
      textEl.style.opacity = '1';
      loaderEl.style.display = 'none';
    }
  }

  showFormError(form, message) {
    this.removeFormMessages(form);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-message form-message--error';
    errorDiv.innerHTML = `
      <div class="message-content">
        <span class="message-icon">⚠️</span>
        <span class="message-text">${message}</span>
      </div>
    `;
    form.insertBefore(errorDiv, form.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  }

  showFormSuccess(form, message) {
    this.removeFormMessages(form);
    const successDiv = document.createElement('div');
    successDiv.className = 'form-message form-message--success';
    successDiv.innerHTML = `
      <div class="message-content">
        <span class="message-icon">✅</span>
        <span class="message-text">${message}</span>
      </div>
    `;
    form.insertBefore(successDiv, form.firstChild);
  }

  removeFormMessages(form) {
    const existingMessages = form.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
  }

  // Profile helper methods
  getUserLevel() {
    const interviews = this.currentUser.interviews_completed || 0;
    if (interviews === 0) return 'Beginner';
    if (interviews < 5) return 'Novice';
    if (interviews < 15) return 'Intermediate';
    if (interviews < 30) return 'Advanced';
    return 'Expert';
  }

  renderUserRatings() {
    const userRatings = this.currentUser.ratings || [];
    
    if (userRatings.length === 0) {
      return `
        <div class="empty-ratings">
          <div class="empty-icon">⭐</div>
          <h3>Пока нет оценок</h3>
          <p>После завершения интервью здесь появятся оценки от интервьюеров</p>
        </div>
      `;
    }

    // Sort ratings by date (newest first)
    const sortedRatings = userRatings.sort((a, b) => 
      new Date(b.completed_at) - new Date(a.completed_at)
    );

    return `
      <div class="ratings-summary">
        <div class="summary-item">
          <span class="summary-value">${this.currentUser.average_rating || '0.0'}</span>
          <span class="summary-label">Средняя оценка</span>
        </div>
        <div class="summary-item">
          <span class="summary-value">${userRatings.length}</span>
          <span class="summary-label">Всего оценок</span>
        </div>
        <div class="summary-item">
          <span class="summary-value">${userRatings.filter(r => r.recommend).length}</span>
          <span class="summary-label">Рекомендаций</span>
        </div>
      </div>
      
      <div class="ratings-list">
        ${sortedRatings.map(rating => this.renderRatingItem(rating)).join('')}
      </div>
    `;
  }

  renderRatingItem(rating) {
    const interview = this.getInterviewById(rating.interview_id);
    const interviewTitle = interview ? interview.title : 'Интервью удалено';
    
    // Format date
    const date = new Date(rating.completed_at);
    const formattedDate = date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Generate stars
    const generateStars = (rating) => {
      const stars = [];
      for (let i = 1; i <= 5; i++) {
        stars.push(i <= rating ? '★' : '☆');
      }
      return stars.join('');
    };

    return `
      <div class="rating-item">
        <div class="rating-header">
          <div class="rating-interview">
            <h4 class="interview-title">${interviewTitle}</h4>
            <p class="interviewer-name">Интервьюер: ${rating.interviewer_name || 'Анонимный'}</p>
            <span class="rating-date">${formattedDate}</span>
          </div>
          <div class="rating-overall">
            <div class="rating-stars">${generateStars(rating.overall_rating)}</div>
            <span class="rating-value">${rating.overall_rating}/5</span>
          </div>
        </div>
        
        <div class="rating-details">
          <div class="rating-scores">
            <div class="score-item">
              <span class="score-label">Технические навыки:</span>
              <span class="score-stars">${generateStars(rating.technical_skills)}</span>
              <span class="score-value">${rating.technical_skills}/5</span>
            </div>
            <div class="score-item">
              <span class="score-label">Коммуникация:</span>
              <span class="score-stars">${generateStars(rating.communication_skills)}</span>
              <span class="score-value">${rating.communication_skills}/5</span>
            </div>
            <div class="score-item">
              <span class="score-label">Решение задач:</span>
              <span class="score-stars">${generateStars(rating.problem_solving)}</span>
              <span class="score-value">${rating.problem_solving}/5</span>
            </div>
          </div>
          
          ${rating.feedback ? `
            <div class="rating-feedback">
              <h5>Обратная связь:</h5>
              <p>${rating.feedback}</p>
            </div>
          ` : ''}
          
          ${rating.recommend ? `
            <div class="rating-recommendation">
              <span class="recommendation-badge">👍 Рекомендован к найму</span>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  renderRecentActivity() {
    // Mock recent activity data
    const mockActivity = [
      {
        type: 'interview',
        title: 'Technical Interview with Sarah Chen',
        date: '2 days ago',
        rating: 4.5,
        status: 'completed'
      },
      {
        type: 'interview',
        title: 'Behavioral Interview with Mike Johnson',
        date: '1 week ago', 
        rating: 4.8,
        status: 'completed'
      }
    ];

    if (mockActivity.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">📅</div>
          <h3>No recent activity</h3>
          <p>Book your first interview to see activity here</p>
          <button class="btn btn--primary" onclick="app.showMarketplace()">
            Browse Interviewers
          </button>
        </div>
      `;
    }

    return `
      <div class="activity-list">
        ${mockActivity.map(activity => `
          <div class="activity-item">
            <div class="activity-icon">
              ${activity.type === 'interview' ? '🎤' : '📝'}
            </div>
            <div class="activity-content">
              <h4>${activity.title}</h4>
              <p class="activity-date">${activity.date}</p>
              ${activity.rating ? `
                <div class="activity-rating">
                  <span class="rating-stars">${'⭐'.repeat(Math.floor(activity.rating))}</span>
                  <span class="rating-number">${activity.rating}</span>
                </div>
              ` : ''}
            </div>
            <div class="activity-status">
              <span class="status-badge status--${activity.status}">${activity.status}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  async updateProfile(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    submitButton.disabled = true;
    submitButton.textContent = 'Saving...';

    try {
      const formData = new FormData(form);
      const updatedData = {
        username: formData.get('username'),
        email: formData.get('email'),
        bio: formData.get('bio')
      };

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Update user data
      Object.assign(this.currentUser, updatedData);
      localStorage.setItem('smock_current_user', JSON.stringify(this.currentUser));

      // Update users array
      const users = JSON.parse(localStorage.getItem('smock_users') || '[]');
      const userIndex = users.findIndex(u => u.id === this.currentUser.id);
      if (userIndex !== -1) {
        users[userIndex] = this.currentUser;
        localStorage.setItem('smock_users', JSON.stringify(users));
      }

      this.showFormSuccess(form, 'Профиль успешно обновлен!');
    } catch (error) {
      this.showFormError(form, 'Failed to update profile: ' + error.message);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Save Changes';
    }
  }

  async updatePreferences(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    submitButton.disabled = true;
    submitButton.textContent = 'Saving...';

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 600));

      // Mock preferences save
      this.showFormSuccess(form, 'Preferences saved successfully!');
    } catch (error) {
      this.showFormError(form, 'Failed to save preferences: ' + error.message);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Save Preferences';
    }
  }

  showAvatarOptions() {
    alert('Avatar customization coming soon!');
  }

  showChangePassword() {
    alert('Password change functionality coming soon!');
  }

  downloadData() {
    const userData = {
      profile: this.currentUser,
      preferences: {},
      activity: []
    };
    
    const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smock-data-${this.currentUser.username}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  showDeleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
        // Remove user data
        const users = JSON.parse(localStorage.getItem('smock_users') || '[]');
        const updatedUsers = users.filter(u => u.id !== this.currentUser.id);
        localStorage.setItem('smock_users', JSON.stringify(updatedUsers));
        localStorage.removeItem('smock_current_user');
        
        alert('Account deleted successfully.');
        this.renderLandingPage();
      }
    }
  }

  // Marketplace helper methods
  setupMarketplaceEvents() {
    // Setup any additional event listeners if needed
  }

  formatCategory(category) {
    const categories = {
      'technical': 'Техническое',
      'behavioral': 'Поведенческое', 
      'system-design': 'Системный дизайн',
      'leadership': 'Лидерство'
    };
    return categories[category] || category;
  }

  formatExperienceLevel(level) {
    const levels = {
      'entry': 'Начальный уровень (0-2 года)',
      'mid': 'Средний уровень (3-5 лет)',
      'senior': 'Старший уровень (6+ лет)',
      'executive': 'Руководящий уровень'
    };
    return levels[level] || level;
  }

  truncateDescription(text, maxLength) {
    if (!text) return '';
    
    // Remove extra whitespace and normalize
    const cleanText = text.trim().replace(/\s+/g, ' ');
    
    if (cleanText.length <= maxLength) {
      return cleanText;
    }
    
    // Find the last space before maxLength to avoid cutting words
    let cutIndex = maxLength;
    for (let i = maxLength - 1; i >= 0; i--) {
      if (cleanText[i] === ' ') {
        cutIndex = i;
        break;
      }
    }
    
    // If no space found, just cut at maxLength
    if (cutIndex === maxLength && cleanText[maxLength - 1] !== ' ') {
      cutIndex = maxLength - 3; // Leave space for ellipsis
    }
    
    return cleanText.substring(0, cutIndex).trim() + '...';
  }

  setActiveFilter(filter) {
    this.activeFilter = filter;
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    
    this.filterInterviews();
  }

  filterInterviews() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const cards = document.querySelectorAll('.interview-card');
    
    cards.forEach(card => {
      const category = card.dataset.category;
      const cardText = card.textContent.toLowerCase();
      
      const matchesFilter = this.activeFilter === 'all' || category === this.activeFilter;
      const matchesSearch = searchTerm === '' || cardText.includes(searchTerm);
      
      card.style.display = (matchesFilter && matchesSearch) ? 'block' : 'none';
    });
  }

  showCreateInterviewCard() {
    if (!this.currentUser) {
      this.showLogin();
      return;
    }

    this.container.innerHTML = `
      <div class="create-interview-container">
        <header class="create-header">
          <div class="container">
            <nav class="create-nav">
              <button class="btn btn--ghost" onclick="app.showMarketplace()">
                ← Назад к бирже
              </button>
              <h1>Создать карточку интервью</h1>
            </nav>
          </div>
        </header>

        <main class="create-main">
          <div class="container">
            <div class="create-form-wrapper">
              <div class="form-section">
                <h2>Детали интервью</h2>
                <p>Создайте подробную карточку интервью чтобы помочь кандидатам практиковаться и улучшать навыки</p>
                
                <form class="create-interview-form" onsubmit="app.handleCreateInterview(event)">
                  <!-- Basic Information -->
                  <div class="form-section-group">
                    <h3>Основная информация</h3>
                    
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label" for="interview-title">
                          <span class="label-text">Название интервью</span>
                          <span class="label-required">*</span>
                        </label>
                        <input 
                          type="text" 
                          id="interview-title" 
                          name="title" 
                          class="form-input"
                          placeholder="например, Собеседование Senior React разработчика"
                          required
                        >
                        <small class="form-help">Сделайте его конкретным и привлекательным для кандидатов</small>
                      </div>
                      
                      <div class="form-group">
                        <label class="form-label" for="interview-category">
                          <span class="label-text">Категория</span>
                          <span class="label-required">*</span>
                        </label>
                        <select id="interview-category" name="category" class="form-select" required>
                          <option value="">Выберите категорию</option>
                          <option value="technical">Техническое интервью</option>
                          <option value="behavioral">Поведенческое интервью</option>
                          <option value="system-design">Системный дизайн</option>
                          <option value="leadership">Лидерское интервью</option>
                        </select>
                      </div>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label" for="interview-description">
                        <span class="label-text">Описание</span>
                        <span class="label-required">*</span>
                      </label>
                      <textarea 
                        id="interview-description" 
                        name="description" 
                        class="form-input form-textarea"
                        placeholder="Опишите что охватывает это интервью, что могут ожидать кандидаты, и как это поможет им..."
                        rows="4"
                        required
                      ></textarea>
                      <small class="form-help">Минимум 100 символов. Будьте конкретны в том, что вы будете рассматривать.</small>
                    </div>
                  </div>

                  <!-- Interview Settings -->
                  <div class="form-section-group">
                    <h3>Настройки интервью</h3>
                    
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label" for="interview-duration">
                          <span class="label-text">Продолжительность (минуты)</span>
                          <span class="label-required">*</span>
                        </label>
                        <select id="interview-duration" name="duration" class="form-select" required>
                          <option value="">Выберите продолжительность</option>
                          <option value="30">30 минут</option>
                          <option value="45">45 минут</option>
                          <option value="60">60 минут</option>
                          <option value="90">90 минут</option>
                          <option value="120">120 минут</option>
                        </select>
                      </div>
                      
                      <div class="form-group">
                        <label class="form-label" for="experience-level">
                          <span class="label-text">Целевой уровень опыта</span>
                          <span class="label-required">*</span>
                        </label>
                        <select id="experience-level" name="experienceLevel" class="form-select" required>
                          <option value="">Выберите уровень</option>
                          <option value="entry">Начальный уровень (0-2 года)</option>
                          <option value="mid">Средний уровень (3-5 лет)</option>
                          <option value="senior">Старший уровень (6+ лет)</option>
                          <option value="executive">Руководящий уровень</option>
                        </select>
                      </div>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label" for="interview-price">
                        <span class="label-text">Цена за сессию (₽)</span>
                        <span class="label-required">*</span>
                      </label>
                      <input 
                        type="number" 
                        id="interview-price" 
                        name="price" 
                        class="form-input"
                        placeholder="например, 5000"
                        min="100"
                        max="50000"
                        required
                      >
                      <small class="form-help">Установите справедливую цену на основе вашего опыта и сложности интервью (₽100 - ₽50,000)</small>
                    </div>
                  </div>

                  <!-- Topics -->
                  <div class="form-section-group">
                    <h3>Темы и навыки</h3>
                    
                    <div class="form-group">
                      <label class="form-label" for="interview-topics">
                        <span class="label-text">Рассматриваемые темы</span>
                        <span class="label-required">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="interview-topics" 
                        name="topics" 
                        class="form-input"
                        placeholder="например, React.js, JavaScript, Hooks, State Management"
                        required
                      >
                      <small class="form-help">Разделяйте темы запятыми. Добавьте 3-8 релевантных тем.</small>
                    </div>
                  </div>

                  <!-- Interviewer Information -->
                  <div class="form-section-group">
                    <h3>Ваша профессиональная информация</h3>
                    
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label" for="interviewer-title">
                          <span class="label-text">Ваша должность</span>
                          <span class="label-required">*</span>
                        </label>
                        <input 
                          type="text" 
                          id="interviewer-title" 
                          name="interviewerTitle" 
                          class="form-input"
                          placeholder="например, Senior Software Engineer"
                          required
                        >
                      </div>
                      
                      <div class="form-group">
                        <label class="form-label" for="interviewer-company">
                          <span class="label-text">Компания</span>
                          <span class="label-required">*</span>
                        </label>
                        <input 
                          type="text" 
                          id="interviewer-company" 
                          name="interviewerCompany" 
                          class="form-input"
                          placeholder="например, Google, Microsoft, Startup Inc."
                          required
                        >
                      </div>
                    </div>
                  </div>

                  <div class="form-actions">
                    <button type="button" class="btn btn--secondary" onclick="app.showMarketplace()">
                      Отмена
                    </button>
                    <button type="submit" class="btn btn--primary">
                      <span class="btn-text">Создать карточку интервью</span>
                      <span class="btn-loader" style="display: none;">
                        <span class="spinner"></span>
                      </span>
                    </button>
                  </div>
                </form>
              </div>

              <!-- Preview Section -->
              <div class="form-preview">
                <h3>Preview</h3>
                <div class="preview-card">
                  <p class="preview-note">Your interview card will appear here as you fill out the form</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  }

  async handleCreateInterview(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector('.btn-text');
    const btnLoader = submitButton.querySelector('.btn-loader');
    
    this.setLoadingState(submitButton, btnText, btnLoader, true);

    try {
      const formData = new FormData(form);
      
      // Validate form data
      this.validateInterviewForm(formData);
      
      // Create interview object
      const newInterview = {
        id: 'int_' + Date.now(),
        title: formData.get('title'),
        description: formData.get('description'),
        category: formData.get('category'),
        duration: parseInt(formData.get('duration')),
        experienceLevel: formData.get('experienceLevel'),
        price: parseFloat(formData.get('price')),
        topics: formData.get('topics').split(',').map(topic => topic.trim()),
        rating: 0, // New interviews start with no rating
        reviewCount: 0,
        interviewer: {
          name: this.currentUser.username,
          title: formData.get('interviewerTitle'),
          company: formData.get('interviewerCompany')
        },
        createdBy: this.currentUser.id,
        createdAt: new Date().toISOString(),
        availableSlots: [] // Will be set up later
      };

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Save to localStorage
      const interviews = JSON.parse(localStorage.getItem('smock_interviews') || '[]');
      interviews.push(newInterview);
      localStorage.setItem('smock_interviews', JSON.stringify(interviews));

      // Show success and redirect
      this.showFormSuccess(form, 'Карточка интервью успешно создана! Перенаправление на биржу...');
      
      setTimeout(() => {
        this.showMarketplace();
      }, 1500);

    } catch (error) {
      this.showFormError(form, error.message);
    } finally {
      this.setLoadingState(submitButton, btnText, btnLoader, false);
    }
  }

  validateInterviewForm(formData) {
    const title = formData.get('title');
    const description = formData.get('description');
    const topics = formData.get('topics');
    const price = parseFloat(formData.get('price'));

    if (title.length < 10) {
      throw new Error('Interview title must be at least 10 characters long');
    }

    if (description.length < 100) {
      throw new Error('Description must be at least 100 characters long');
    }

    if (!topics || topics.split(',').length < 3) {
      throw new Error('Please add at least 3 topics separated by commas');
    }

    if (price < 100 || price > 50000) {
      throw new Error('Price must be between ₽100 and ₽50,000');
    }
  }

  bookInterview(interviewId) {
    if (!this.currentUser) {
      this.showLogin();
      return;
    }

    // Find the interview
    const interviews = this.getInterviewCards();
    const interview = interviews.find(i => i.id === interviewId);
    
    if (!interview) {
      alert('Интервью не найдено');
      return;
    }

    // Create booking (simplified)
    const bookingId = `booking_${Date.now()}`;
    
    // Find interviewer's user ID (simplified - in real app this would be more complex)
    const users = JSON.parse(localStorage.getItem('smock_users') || '[]');
    const interviewer = users.find(u => u.username === interview.interviewer.name) || 
                       { id: 'system', username: interview.interviewer.name };
    
    // Add notification to interviewer
    this.addNotification(interviewer.id, {
      type: 'booking',
      title: 'Новое бронирование интервью!',
      message: `${this.currentUser.username} забронировал ваше интервью "${interview.title}"`,
      action: {
        type: 'view_booking',
        label: 'Посмотреть детали',
        data: bookingId
      }
    });

    // Add confirmation notification to current user
    this.addNotification(this.currentUser.id, {
      type: 'booking',
      title: 'Интервью забронировано!',
      message: `Вы успешно забронировали интервью "${interview.title}" с ${interview.interviewer.name}`,
      action: {
        type: 'view_interview',
        label: 'Посмотреть детали',
        data: interviewId
      }
    });

    alert(`Интервью "${interview.title}" успешно забронировано! Уведомление отправлено интервьюеру.`);
    
    // Add some demo notifications for testing
    this.addDemoNotifications();
  }

  addDemoNotifications() {
    if (!this.currentUser) return;
    
    // Check if demo notifications already exist
    const notifications = this.getNotifications();
    if (notifications.some(n => n.title.includes('Добро пожаловать'))) return;
    
    // Add welcome notification
    this.addNotification(this.currentUser.id, {
      type: 'system',
      title: 'Добро пожаловать в SMock!',
      message: 'Спасибо за регистрацию. Здесь вы будете получать уведомления о бронированиях интервью.'
    });

    // Add demo booking notification
    this.addNotification(this.currentUser.id, {
      type: 'booking',
      title: 'Новое бронирование интервью',
      message: 'Пользователь Ivan Petrov забронировал ваше интервью "Frontend React собеседование"',
      action: {
        type: 'view_booking',
        label: 'Посмотреть детали',
        data: 'demo_booking_1'
      }
    });

    // Add reminder notification  
    this.addNotification(this.currentUser.id, {
      type: 'reminder',
      title: 'Напоминание о интервью',
      message: 'У вас интервью с Maria Sidorova через 1 час',
      action: {
        type: 'view_interview',
        label: 'Подготовиться',
        data: 'demo_interview_1'
      }
    });
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('smock_current_user');
    this.renderLandingPage();
  }

  showMarketplace() {
    this.container.innerHTML = `
      <div class="marketplace-container">
        <header class="app-header">
          <nav class="nav">
            <div class="nav-container">
              <div class="nav-brand">
                <h1><a href="#" onclick="app.goToHome(); return false;" style="text-decoration: none; color: inherit;">SMock</a></h1>
              </div>
              <div class="nav-menu">
                ${this.currentUser ? `
                  <button class="btn btn--ghost" onclick="app.renderDashboard()">Панель</button>
                  <button class="btn btn--ghost" onclick="app.showProfile()">Профиль</button>
                  <button class="btn btn--ghost" onclick="app.logout()">Выход</button>
                ` : `
                  <button class="btn btn--ghost" onclick="app.showLogin()">Войти</button>
                  <button class="btn btn--secondary" onclick="app.showRegister()">Регистрация</button>
                `}
              </div>
            </div>
          </nav>
        </header>

        <main class="marketplace-main">
          <div class="container">
            <!-- Marketplace Header -->
            <section class="marketplace-header">
              <div class="header-content">
                <h1>Биржа собеседований 💼</h1>
                <p>Связывайтесь с профессионалами отрасли для персонализированных пробных собеседований</p>
              </div>
              
              <div class="header-actions">
                ${this.currentUser ? `
                  <button class="btn btn--primary" onclick="app.showCreateInterviewCard()">
                    <span class="btn-icon">+</span>
                    Создать карточку интервью
                  </button>
                ` : `
                  <button class="btn btn--primary" onclick="app.showRegister()">
                    Присоединиться для бронирования интервью
                  </button>
                `}
              </div>
            </section>

            <!-- Search and Filters -->
            <section class="marketplace-search">
              <div class="search-bar">
                <div class="search-input-group">
                  <input 
                    type="text" 
                    id="search-input" 
                    class="search-input" 
                    placeholder="Поиск по роли, компании или экспертизе..."
                    oninput="app.filterInterviews()"
                  >
                  <button class="search-btn" onclick="app.filterInterviews()">
                    🔍
                  </button>
                </div>
              </div>
              
              <div class="filter-tabs">
                <button class="filter-tab active" onclick="app.setActiveFilter('all')" data-filter="all">
                  Все интервью
                </button>
                <button class="filter-tab" onclick="app.setActiveFilter('technical')" data-filter="technical">
                  Технические
                </button>
                <button class="filter-tab" onclick="app.setActiveFilter('behavioral')" data-filter="behavioral">
                  Поведенческие
                </button>
                <button class="filter-tab" onclick="app.setActiveFilter('system-design')" data-filter="system-design">
                  Системный дизайн
                </button>
                <button class="filter-tab" onclick="app.setActiveFilter('leadership')" data-filter="leadership">
                  Лидерство
                </button>
              </div>
            </section>

            <!-- Interview Cards Grid -->
            <section class="marketplace-grid">
              <div id="interviews-grid" class="interviews-grid">
                ${this.renderInterviewCards()}
              </div>
            </section>
          </div>
        </main>
      </div>
    `;
    
    this.activeFilter = 'all';
    this.setupMarketplaceEvents();
  }

  renderInterviewCards() {
    const interviews = this.getInterviewCards();
    
    if (interviews.length === 0) {
      return `
        <div class="empty-marketplace">
          <div class="empty-icon">💼</div>
          <h3>Интервью пока недоступны</h3>
          <p>Станьте первым, кто создаст карточку интервью и поможет другим практиковаться!</p>
          ${this.currentUser ? `
            <button class="btn btn--primary" onclick="app.showCreateInterviewCard()">
              Создать первую карточку интервью
            </button>
          ` : `
            <button class="btn btn--primary" onclick="app.showRegister()">
              Зарегистрируйтесь чтобы начать
            </button>
          `}
        </div>
      `;
    }

    return interviews.map(interview => `
      <div class="interview-card" data-category="${interview.category}">
        <div class="card-header">
          <div class="interviewer-info">
            <div class="interviewer-avatar">
              ${interview.interviewer.name.charAt(0).toUpperCase()}
            </div>
            <div class="interviewer-details">
              <h3 class="interviewer-name">${interview.interviewer.name}</h3>
              <p class="interviewer-title">${interview.interviewer.title}</p>
              <p class="interviewer-company">${interview.interviewer.company}</p>
            </div>
          </div>
          <div class="interview-rating">
            <div class="rating-stars">
              ${interview.reviewCount > 0 ? '⭐'.repeat(Math.floor(interview.rating)) : ''}
            </div>
            <span class="rating-number">${interview.reviewCount > 0 ? interview.rating : 'No rating'}</span>
            <span class="rating-count">(${interview.reviewCount} reviews)</span>
          </div>
        </div>

        <div class="card-content">
          <h4 class="interview-title">${interview.title}</h4>
          <p class="interview-description">${this.truncateDescription(interview.description, 150)}</p>
          
          <div class="interview-details">
            <div class="detail-item">
              <span class="detail-label">Категория:</span>
              <span class="category-badge category--${interview.category}">${this.formatCategory(interview.category)}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Продолжительность:</span>
              <span class="detail-value">${interview.duration} минут</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Уровень опыта:</span>
              <span class="detail-value">${this.formatExperienceLevel(interview.experienceLevel)}</span>
            </div>
          </div>

          <div class="interview-topics">
            <strong>Рассматриваемые темы:</strong>
            <div class="topics-list">
              ${interview.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="card-footer">
          <div class="price-info">
            <span class="price">₽${interview.price}</span>
            <span class="price-unit">за сессию</span>
          </div>
          
          ${this.currentUser ? `
            <button class="btn btn--primary" onclick="app.bookInterview('${interview.id}')">
              Забронировать интервью
            </button>
          ` : `
            <button class="btn btn--primary" onclick="app.showLogin()">
              Войти для бронирования
            </button>
          `}
        </div>
      </div>
    `).join('');
  }

  getInterviewCards() {
    // Mock interview data - in real app this would come from database
    let mockInterviews = JSON.parse(localStorage.getItem('smock_interviews') || '[]');
    
    // Check if we have old data with wrong prices and clear it
    const hasOldPricing = mockInterviews.some(interview => 
      interview.price < 1000 && interview.createdBy === 'system'
    );
    
    if (hasOldPricing) {
      // Clear old data and recreate with correct pricing
      mockInterviews = [];
      localStorage.removeItem('smock_interviews');
    }
    
    // If no interviews exist, create some sample ones
    if (mockInterviews.length === 0) {
      const sampleInterviews = [
        {
          id: 'int_1',
          title: 'Frontend React собеседование',
          description: 'Комплексное React.js собеседование, охватывающее hooks, управление состоянием и лучшие практики. Идеально для позиций среднего и старшего уровня.',
          category: 'technical',
          duration: 60,
          experienceLevel: 'mid',
          price: 4500,
          topics: ['React.js', 'JavaScript', 'Hooks', 'Redux', 'Testing'],
          rating: 4.8,
          reviewCount: 23,
          interviewer: {
            name: 'Анна Петрова',
            title: 'Senior Frontend Engineer',
            company: 'Яндекс'
          },
          createdBy: 'system',
          availableSlots: ['2024-01-15T10:00:00', '2024-01-16T14:00:00']
        },
        {
          id: 'int_2',
          title: 'Собеседование по системному дизайну',
          description: 'Глубокое погружение в принципы системного дизайна, масштабируемость и паттерны архитектуры. Идеально для старших инженерных ролей.',
          category: 'system-design',
          duration: 90,
          experienceLevel: 'senior',
          price: 7500,
          topics: ['Scalability', 'Database Design', 'Load Balancing', 'Microservices', 'API Design'],
          rating: 4.9,
          reviewCount: 17,
          interviewer: {
            name: 'Михаил Соколов',
            title: 'Staff Engineer',
            company: 'VK'
          },
          createdBy: 'system',
          availableSlots: ['2024-01-17T16:00:00', '2024-01-18T10:00:00']
        },
        {
          id: 'int_3',
          title: 'Поведенческое собеседование на лидерство',
          description: 'Практика лидерских сценариев, ситуаций управления командой и поведенческих вопросов уровня руководителей.',
          category: 'behavioral',
          duration: 45,
          experienceLevel: 'senior',
          price: 5500,
          topics: ['Leadership', 'Team Management', 'Conflict Resolution', 'Strategic Thinking'],
          rating: 4.7,
          reviewCount: 31,
          interviewer: {
            name: 'Елена Кузнецова',
            title: 'Engineering Manager',
            company: 'Сбер'
          },
          createdBy: 'system',
          availableSlots: ['2024-01-19T13:00:00', '2024-01-20T11:00:00']
        },
        {
          id: 'int_4',
          title: 'Python Backend разработка собеседование',
          description: 'Комплексное Python собеседование с фокусом на Django, REST API, оптимизацию базы данных и паттерны backend архитектуры.',
          category: 'technical',
          duration: 75,
          experienceLevel: 'mid',
          price: 5000,
          topics: ['Python', 'Django', 'REST APIs', 'PostgreSQL', 'Docker'],
          rating: 0,
          reviewCount: 0,
          interviewer: {
            name: 'Алексей Новиков',
            title: 'Backend Developer',
            company: 'Тинькофф'
          },
          createdBy: 'system',
          availableSlots: ['2024-01-21T15:00:00', '2024-01-22T12:00:00']
        }
      ];
      
      localStorage.setItem('smock_interviews', JSON.stringify(sampleInterviews));
      return sampleInterviews;
    }
    
    return mockInterviews;
  }

  showProfile() {
    if (!this.currentUser) {
      this.showLogin();
      return;
    }

    this.container.innerHTML = `
      <div class="profile-container">
        <header class="profile-header">
          <div class="container">
            <nav class="profile-nav">
              <button class="btn btn--ghost" onclick="app.renderDashboard()">
                ← Назад к панели
              </button>
              <div class="nav-actions">
                <button class="btn btn--ghost notification-btn" onclick="app.showNotifications()" style="position: relative;">
                  🔔 Уведомления
                  <span class="notification-badge" style="display: none; position: absolute; top: 8px; right: 8px; background: #e74c3c; color: white; border-radius: 50%; width: 16px; height: 16px; font-size: 10px; display: flex; align-items: center; justify-content: center; font-weight: bold;"></span>
                </button>
                <button class="btn btn--ghost" onclick="app.logout()">Выход</button>
              </div>
            </nav>
            
            <div class="profile-hero">
              <div class="profile-avatar">
                <div class="avatar-circle">
                  ${this.currentUser.username.charAt(0).toUpperCase()}
                </div>
                <button class="avatar-edit-btn" onclick="app.showAvatarOptions()">
                  <span class="edit-icon">📷</span>
                </button>
              </div>
              
              <div class="profile-info">
                <h1 class="profile-name">${this.currentUser.username}</h1>
                <p class="profile-email">${this.currentUser.email}</p>
                <div class="profile-badges">
                  <span class="badge badge--primary">Участник с ${new Date(this.currentUser.created_at).getFullYear()}</span>
                  <span class="badge badge--secondary">${this.currentUser.interviews_completed || 0} собеседований</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main class="profile-main">
          <div class="container">
            <div class="profile-grid">
              <!-- Account Settings -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>Настройки аккаунта</h2>
                  <p>Управление информацией о аккаунте и предпочтениями</p>
                </div>
                
                <div class="settings-card">
                  <form class="profile-form" onsubmit="app.updateProfile(event)">
                    <div class="form-row">
                      <div class="form-group">
                        <label class="form-label" for="profile-username">
                          <span class="label-text">Имя пользователя</span>
                        </label>
                        <input 
                          type="text" 
                          id="profile-username" 
                          name="username" 
                          class="form-input"
                          value="${this.currentUser.username}"
                          required
                        >
                      </div>
                      
                      <div class="form-group">
                        <label class="form-label" for="profile-email">
                          <span class="label-text">Электронная почта</span>
                        </label>
                        <input 
                          type="email" 
                          id="profile-email" 
                          name="email" 
                          class="form-input"
                          value="${this.currentUser.email}"
                          required
                        >
                      </div>
                    </div>
                    
                    <div class="form-group">
                      <label class="form-label" for="profile-bio">
                        <span class="label-text">Биография</span>
                      </label>
                      <textarea 
                        id="profile-bio" 
                        name="bio" 
                        class="form-input form-textarea"
                        placeholder="Расскажите о себе..."
                        rows="3"
                      >${this.currentUser.bio || ''}</textarea>
                      <small class="form-help">Это будет показано потенциальным интервьюерам</small>
                    </div>
                    
                    <div class="form-actions">
                      <button type="submit" class="btn btn--primary">
                        Сохранить изменения
                      </button>
                    </div>
                  </form>
                </div>
              </section>

              <!-- Published Interviews -->
              <section class="profile-section published-interviews">
                <div class="section-header">
                  <h2>📝 Мои опубликованные интервью</h2>
                  <p>Управление вашими интервью и кандидатами</p>
                </div>
                
                <div class="published-interviews-card">
                  ${this.renderPublishedInterviews()}
                </div>
              </section>

              <!-- Stats & Activity -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>Ваша статистика</h2>
                  <p>Отследите прогресс собеседований</p>
                </div>
                
                <div class="stats-grid">
                  <div class="stat-item">
                    <div class="stat-icon">🎯</div>
                    <div class="stat-info">
                      <span class="stat-number">${this.currentUser.interviews_completed || 0}</span>
                      <span class="stat-label">Собеседований завершено</span>
                    </div>
                  </div>
                  
                  <div class="stat-item">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-info">
                      <span class="stat-number">${this.currentUser.average_rating || 'N/A'}</span>
                      <span class="stat-label">Средняя оценка</span>
                    </div>
                  </div>
                  
                  <div class="stat-item">
                    <div class="stat-icon">💰</div>
                    <div class="stat-info">
                      <span class="stat-number">₽${this.currentUser.balance || '0.00'}</span>
                      <span class="stat-label">Баланс аккаунта</span>
                    </div>
                  </div>
                  
                  <div class="stat-item">
                    <div class="stat-icon">🏆</div>
                    <div class="stat-info">
                      <span class="stat-number">${this.getUserLevel()}</span>
                      <span class="stat-label">Уровень</span>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Interview Ratings -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>⭐ Полученные оценки</h2>
                  <p>Обратная связь от интервьюеров</p>
                </div>
                
                <div class="ratings-card">
                  ${this.renderUserRatings()}
                </div>
              </section>

              <!-- Preferences -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>Предпочтения</h2>
                  <p>Настройте свой опыт</p>
                </div>
                
                <div class="preferences-card">
                  <form class="preferences-form" onsubmit="app.updatePreferences(event)">
                    <div class="preference-group">
                      <h3>Уведомления</h3>
                      <div class="toggle-group">
                        <div class="toggle-item">
                          <input type="checkbox" id="email-notifications" name="emailNotifications" class="toggle-input" checked>
                          <label for="email-notifications" class="toggle-label">
                            <span class="toggle-text">Email-уведомления о новых собеседованиях</span>
                          </label>
                        </div>
                        
                        <div class="toggle-item">
                          <input type="checkbox" id="sms-notifications" name="smsNotifications" class="toggle-input">
                          <label for="sms-notifications" class="toggle-label">
                            <span class="toggle-text">SMS-напоминания о предстоящих сессиях</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    
                    <div class="preference-group">
                      <h3>Предпочтения собеседований</h3>
                      <div class="form-group">
                        <label class="form-label" for="preferred-time">
                          <span class="label-text">Предпочтительное время собеседований</span>
                        </label>
                        <select id="preferred-time" name="preferredTime" class="form-select">
                          <option value="morning">Утро (9:00 - 12:00)</option>
                          <option value="afternoon">День (13:00 - 17:00)</option>
                          <option value="evening">Вечер (18:00 - 21:00)</option>
                          <option value="flexible">Гибкий график</option>
                        </select>
                      </div>
                      
                      <div class="form-group">
                        <label class="form-label" for="experience-level">
                          <span class="label-text">Уровень опыта</span>
                        </label>
                        <select id="experience-level" name="experienceLevel" class="form-select">
                          <option value="entry">Начальный (0-2 года)</option>
                          <option value="mid">Средний (3-5 лет)</option>
                          <option value="senior">Старший (6+ лет)</option>
                          <option value="executive">Руководящий</option>
                        </select>
                      </div>
                    </div>
                    
                    <div class="form-actions">
                      <button type="submit" class="btn btn--secondary">
                        Сохранить настройки
                      </button>
                    </div>
                  </form>
                </div>
              </section>

              <!-- Notifications -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>🔔 Уведомления</h2>
                  <p>Последние уведомления о бронированиях и интервью</p>
                </div>
                
                <div class="notifications-card">
                  ${this.renderNotifications()}
                </div>
              </section>

              <!-- Account Actions -->
              <section class="profile-section">
                <div class="section-header">
                  <h2>Управление аккаунтом</h2>
                  <p>Дополнительные действия с аккаунтом</p>
                </div>
                
                <div class="actions-card">
                  <div class="action-buttons">
                    <button class="btn btn--secondary" onclick="app.showChangePassword()">
                      Изменить пароль
                    </button>
                    
                    <button class="btn btn--secondary" onclick="app.downloadData()">
                      Скачать мои данные
                    </button>
                    
                    <button class="btn btn--danger" onclick="app.showDeleteAccount()">
                      Удалить аккаунт
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    `;
    
    // Update notification badge after rendering
    setTimeout(() => this.updateNotificationBadge(), 100);
  }

  showNotifications() {
    // First show the profile page
    this.showProfile();
    
    // Then scroll to notifications section after a short delay
    setTimeout(() => {
      const notificationsSection = document.querySelector('.notifications-card');
      if (notificationsSection) {
        notificationsSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
        
        // Add a highlight effect to draw attention
        notificationsSection.style.transition = 'all 0.3s ease';
        notificationsSection.style.boxShadow = '0 0 20px rgba(52, 152, 219, 0.3)';
        notificationsSection.style.border = '2px solid #3498db';
        
        // Remove highlight after 2 seconds
        setTimeout(() => {
          notificationsSection.style.boxShadow = '';
          notificationsSection.style.border = '';
        }, 2000);
      }
    }, 200);
  }

  renderNotifications(page = 1) {
    const notifications = this.getNotifications();
    const itemsPerPage = 5;
    const totalPages = Math.ceil(notifications.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedNotifications = notifications.slice(startIndex, endIndex);
    
    if (notifications.length === 0) {
      return `
        <div class="empty-notifications">
          <div class="empty-icon">🔕</div>
          <h3>Нет новых уведомлений</h3>
          <p>Здесь будут отображаться уведомления о бронированиях интервью</p>
        </div>
      `;
    }

    return `
      <div class="notifications-container">
        <div class="notifications-header">
          <h3>Уведомления (${notifications.length})</h3>
          <div class="notifications-actions">
            <button class="btn btn--ghost btn--sm" onclick="app.markAllNotificationsRead()">
              ✓ Отметить все
            </button>
            <button class="btn btn--ghost btn--sm" onclick="app.clearReadNotifications()">
              🗑️ Очистить прочитанные
            </button>
          </div>
        </div>
        
        <div class="notifications-list">
          ${paginatedNotifications.map(notification => `
            <div class="notification-card ${notification.read ? 'read' : 'unread'}" data-id="${notification.id}">
              <div class="notification-status-indicator ${notification.read ? 'read' : 'unread'}"></div>
              
              <div class="notification-icon-wrapper">
                <div class="notification-icon ${notification.type}">
                  ${this.getNotificationIcon(notification.type)}
                </div>
              </div>
              
              <div class="notification-content">
                <div class="notification-header">
                  <h4 class="notification-title">${notification.title}</h4>
                  <span class="notification-time">${this.formatNotificationTime(notification.timestamp)}</span>
                </div>
                <p class="notification-message">${notification.message}</p>
                
                ${notification.action ? `
                  <div class="notification-actions">
                    <button class="btn btn--sm btn--primary" onclick="app.handleNotificationAction('${notification.id}', '${notification.action.type}', '${notification.action.data || ''}')">
                      ${notification.action.label}
                    </button>
                  </div>
                ` : ''}
              </div>
              
              <div class="notification-controls">
                ${!notification.read ? `
                  <button class="mark-read-btn" onclick="app.markNotificationRead('${notification.id}')" title="Отметить как прочитанное">
                    ✓
                  </button>
                ` : ''}
                <button class="delete-notification-btn" onclick="app.deleteNotification('${notification.id}')" title="Удалить уведомление">
                  🗑️
                </button>
              </div>
            </div>
          `).join('')}
        </div>
        
        ${totalPages > 1 ? `
          <div class="notifications-pagination">
            <button class="btn btn--ghost btn--sm" 
                    onclick="app.showNotificationsPage(${page - 1})" 
                    ${page === 1 ? 'disabled' : ''}>
              ← Назад
            </button>
            
            <div class="pagination-info">
              <span>Страница ${page} из ${totalPages}</span>
              <div class="pagination-dots">
                ${Array.from({length: totalPages}, (_, i) => i + 1).map(p => `
                  <button class="pagination-dot ${p === page ? 'active' : ''}" 
                          onclick="app.showNotificationsPage(${p})">
                    ${p}
                  </button>
                `).join('')}
              </div>
            </div>
            
            <button class="btn btn--ghost btn--sm" 
                    onclick="app.showNotificationsPage(${page + 1})" 
                    ${page === totalPages ? 'disabled' : ''}>
              Вперед →
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  getNotifications() {
    if (!this.currentUser) return [];
    
    try {
      const notifications = localStorage.getItem(`smock_notifications_${this.currentUser.id}`) || '[]';
      return JSON.parse(notifications).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } catch {
      return [];
    }
  }

  addNotification(userId, notification) {
    try {
      const notifications = JSON.parse(localStorage.getItem(`smock_notifications_${userId}`) || '[]');
      const newNotification = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        read: false,
        ...notification
      };
      
      notifications.unshift(newNotification);
      
      // Keep only last 50 notifications
      if (notifications.length > 50) {
        notifications.splice(50);
      }
      
      localStorage.setItem(`smock_notifications_${userId}`, JSON.stringify(notifications));
      
      // If this is the current user, update notification badge
      if (this.currentUser && userId === this.currentUser.id) {
        this.updateNotificationBadge();
      }
      
      return newNotification;
    } catch (error) {
      console.error('Error adding notification:', error);
    }
  }

  getNotificationIcon(type) {
    const icons = {
      'booking': '📅',
      'cancellation': '❌',
      'reminder': '⏰',
      'completion': '✅',
      'payment': '💰',
      'message': '💬',
      'system': '🔧'
    };
    return icons[type] || '📢';
  }

  formatNotificationTime(timestamp) {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Только что';
    if (diffInMinutes < 60) return `${diffInMinutes} мин назад`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} ч назад`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} дн назад`;
    
    return notificationTime.toLocaleDateString('ru-RU');
  }

  markNotificationRead(notificationId) {
    if (!this.currentUser) return;
    
    try {
      const notifications = this.getNotifications();
      const notification = notifications.find(n => n.id === notificationId);
      
      if (notification) {
        notification.read = true;
        localStorage.setItem(`smock_notifications_${this.currentUser.id}`, JSON.stringify(notifications));
        
        // Refresh the notifications display
        const notificationElement = document.querySelector(`[data-id="${notificationId}"]`);
        if (notificationElement) {
          notificationElement.classList.remove('unread');
          notificationElement.classList.add('read');
          const markReadBtn = notificationElement.querySelector('.mark-read-btn');
          if (markReadBtn) markReadBtn.remove();
        }
        
        this.updateNotificationBadge();
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  markAllNotificationsRead() {
    if (!this.currentUser) return;
    
    try {
      const notifications = this.getNotifications();
      notifications.forEach(notification => notification.read = true);
      localStorage.setItem(`smock_notifications_${this.currentUser.id}`, JSON.stringify(notifications));
      
      // Refresh the profile page to update the display
      this.showProfile();
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }

  clearReadNotifications() {
    if (!this.currentUser) return;
    
    try {
      const notifications = this.getNotifications();
      const unreadNotifications = notifications.filter(n => !n.read);
      localStorage.setItem(`smock_notifications_${this.currentUser.id}`, JSON.stringify(unreadNotifications));
      
      // Refresh the profile page
      this.showProfile();
    } catch (error) {
      console.error('Error clearing read notifications:', error);
    }
  }

  showNotificationsPage(page) {
    this.showProfile();
    // Update only the notifications section with new page
    setTimeout(() => {
      const notificationsCard = document.querySelector('.notifications-card .card-content');
      if (notificationsCard) {
        notificationsCard.innerHTML = this.renderNotifications(page);
      }
    }, 100);
  }

  deleteNotification(notificationId) {
    if (!this.currentUser) return;
    
    try {
      const notifications = this.getNotifications();
      const updatedNotifications = notifications.filter(n => n.id !== notificationId);
      localStorage.setItem(`smock_notifications_${this.currentUser.id}`, JSON.stringify(updatedNotifications));
      
      // Refresh the profile page
      this.showProfile();
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  }

  updateNotificationBadge() {
    if (!this.currentUser) return;
    
    const unreadCount = this.getNotifications().filter(n => !n.read).length;
    
    // Update notification badge in navigation
    const badges = document.querySelectorAll('.notification-badge');
    badges.forEach(badge => {
      if (unreadCount > 0) {
        badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    });
  }

  handleNotificationAction(notificationId, actionType, actionData) {
    // Mark notification as read first
    this.markNotificationRead(notificationId);
    
    // Handle different action types
    switch (actionType) {
      case 'view_interview':
        // Navigate to interview details
        console.log('Viewing interview:', actionData);
        break;
      case 'accept_booking':
        // Accept the booking
        this.acceptBooking(actionData);
        break;
      case 'decline_booking':
        // Decline the booking
        this.declineBooking(actionData);
        break;
      case 'reschedule':
        // Open reschedule dialog
        this.showRescheduleDialog(actionData);
        break;
      default:
        console.log('Unknown notification action:', actionType);
    }
  }

  showInterviewerSignup() {
    this.container.innerHTML = `
      <div class="interviewer-signup">
        <h1>Become an Interviewer</h1>
        <p>Application process coming soon</p>
        <button class="btn btn--secondary" onclick="app.renderDashboard()">
          Back to Dashboard
        </button>
      </div>
    `;
  }

  showError(error) {
    this.container.innerHTML = `
      <div class="error-container">
        <h1>Application Error</h1>
        <p>Failed to start SMock Platform:</p>
        <pre>${error.message}</pre>
        <button class="btn btn--primary" onclick="window.location.reload()">Retry</button>
      </div>
    `;
  }

  setupNavigation() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (event) => {
      // Don't auto-redirect when navigating back/forward
      // Let the user stay on the current page
      console.log('Navigation event detected, staying on current page');
    });
  }

  // Published Interviews Management
  renderPublishedInterviews() {
    const publishedInterviews = this.getPublishedInterviews();
    
    if (publishedInterviews.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>У вас нет опубликованных интервью</h3>
          <p>Начните создавать интервью для других участников</p>
          <button class="btn btn--primary" onclick="app.showCreateInterviewCard()">
            Создать интервью
          </button>
        </div>
      `;
    }

    return `
      <div class="published-interviews-list">
        ${publishedInterviews.map(interview => `
          <div class="interview-card" data-id="${interview.id}">
            <div class="interview-header">
              <div class="interview-info">
                <h4 class="interview-title">${interview.title}</h4>
                <p class="interview-description">${interview.description}</p>
                <div class="interview-meta">
                  <span class="interview-type">${interview.type}</span>
                  <span class="interview-price">₽${interview.price}</span>
                  <span class="interview-date">Создано: ${this.formatDate(interview.created_at)}</span>
                </div>
              </div>
              <div class="interview-actions">
                <button class="btn btn--ghost btn--sm" onclick="app.editInterview('${interview.id}')">
                  Редактировать
                </button>
                <button class="btn btn--ghost btn--sm toggle-candidates-btn" onclick="app.toggleCandidates('${interview.id}')">
                  Кандидаты (${this.getCandidatesCount(interview.id)})
                  <span class="toggle-icon">▼</span>
                </button>
              </div>
            </div>
            
            <div class="candidates-section" id="candidates-${interview.id}" style="display: none;">
              <div class="candidates-header">
                <h5>Откликнувшиеся кандидаты</h5>
              </div>
              <div class="candidates-content">
                ${this.renderCandidates(interview.id)}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderCandidates(interviewId, page = 1) {
    const candidates = this.getCandidatesForInterview(interviewId);
    const itemsPerPage = 3;
    const totalPages = Math.ceil(candidates.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedCandidates = candidates.slice(startIndex, endIndex);

    if (candidates.length === 0) {
      return `
        <div class="empty-candidates">
          <p>Пока нет откликов на это интервью</p>
        </div>
      `;
    }

    return `
      <div class="candidates-list">
        ${paginatedCandidates.map(candidate => `
          <div class="candidate-card" data-id="${candidate.id}">
            <div class="candidate-avatar">
              <div class="avatar-circle candidate-avatar-small">
                ${candidate.username.charAt(0).toUpperCase()}
              </div>
            </div>
            
            <div class="candidate-info">
              <h6 class="candidate-name">${candidate.username}</h6>
              <p class="candidate-email">${candidate.email}</p>
              <p class="candidate-bio">${candidate.bio || 'Биография не указана'}</p>
              <div class="candidate-meta">
                <span class="candidate-level">Уровень: ${candidate.experience_level || 'Не указан'}</span>
                <span class="candidate-applied">Откликнулся: ${this.formatDate(candidate.applied_at)}</span>
              </div>
            </div>
            
            <div class="candidate-actions">
              ${candidate.status === 'completed' ? `
                <button class="btn btn--success btn--sm" disabled>
                  ✓ Интервью завершено
                </button>
              ` : `
                <button class="btn btn--success btn--sm" onclick="app.completeInterview('${interviewId}', '${candidate.id}')">
                  Завершить интервью
                </button>
              `}
            </div>
          </div>
        `).join('')}
      </div>
      
      ${totalPages > 1 ? `
        <div class="candidates-pagination">
          <button class="btn btn--ghost btn--sm" 
                  onclick="app.showCandidatesPage('${interviewId}', ${page - 1})" 
                  ${page === 1 ? 'disabled' : ''}>
            ← Назад
          </button>
          
          <div class="pagination-info">
            <span>Страница ${page} из ${totalPages}</span>
          </div>
          
          <button class="btn btn--ghost btn--sm" 
                  onclick="app.showCandidatesPage('${interviewId}', ${page + 1})" 
                  ${page === totalPages ? 'disabled' : ''}>
            Вперед →
          </button>
        </div>
      ` : ''}
    `;
  }

  toggleCandidates(interviewId) {
    const candidatesSection = document.getElementById(`candidates-${interviewId}`);
    const toggleBtn = candidatesSection.previousElementSibling.querySelector('.toggle-candidates-btn');
    const toggleIcon = toggleBtn.querySelector('.toggle-icon');
    
    if (candidatesSection.style.display === 'none') {
      candidatesSection.style.display = 'block';
      toggleIcon.textContent = '▲';
      
      // Load candidates content if not already loaded
      const candidatesContent = candidatesSection.querySelector('.candidates-content');
      if (candidatesContent.innerHTML.trim() === '') {
        candidatesContent.innerHTML = this.renderCandidates(interviewId);
      }
    } else {
      candidatesSection.style.display = 'none';
      toggleIcon.textContent = '▼';
    }
  }

  showCandidatesPage(interviewId, page) {
    const candidatesContent = document.querySelector(`#candidates-${interviewId} .candidates-content`);
    if (candidatesContent) {
      candidatesContent.innerHTML = this.renderCandidates(interviewId, page);
    }
  }

  completeInterview(interviewId, candidateId) {
    console.log('completeInterview called with:', { interviewId, candidateId });
    
    // Check if candidate is already completed
    const candidate = this.getCandidateById(candidateId);
    if (candidate && candidate.status === 'completed') {
      this.showToast('Интервью уже завершено для этого кандидата', 'info');
      return;
    }
    
    // Immediately disable the button to prevent double clicks
    const buttonElement = document.querySelector(`[onclick="app.completeInterview('${interviewId}', '${candidateId}')"]`);
    if (buttonElement) {
      buttonElement.disabled = true;
      buttonElement.innerHTML = '⏳ Завершение...';
    }
    
    // Check if data exists
    const interview = this.getInterviewById(interviewId);
    
    console.log('Found candidate:', candidate);
    console.log('Found interview:', interview);
    
    // Show rating modal
    this.showInterviewRatingModal(interviewId, candidateId);
  }

  showInterviewRatingModal(interviewId, candidateId) {
    const candidate = this.getCandidateById(candidateId);
    const interview = this.getInterviewById(interviewId);
    
    if (!candidate) {
      console.error('Candidate not found:', candidateId);
      this.showToast('Ошибка: Кандидат не найден', 'error');
      return;
    }
    
    if (!interview) {
      console.error('Interview not found:', interviewId);
      this.showToast('Ошибка: Интервью не найдено', 'error');
      return;
    }
    
    console.log('Opening rating modal for:', { candidate, interview });
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal interview-rating-modal">
        <div class="modal-header">
          <h3>Завершение интервью</h3>
          <button class="modal-close" onclick="app.closeModal()">&times;</button>
        </div>
        
        <div class="modal-body">
          <div class="interview-summary">
            <h4>Интервью: ${interview.title}</h4>
            <p>Кандидат: ${candidate.username}</p>
          </div>
          
          <form class="rating-form" onsubmit="app.submitInterviewRating(event, '${interviewId}', '${candidateId}')">
            <div class="form-group">
              <label class="form-label">Общая оценка</label>
              <div class="rating-stars">
                ${[1, 2, 3, 4, 5].map(rating => `
                  <button type="button" class="star-btn" data-rating="${rating}" onclick="app.setRating('overall_rating', ${rating})">
                    ⭐
                  </button>
                `).join('')}
              </div>
              <input type="hidden" name="overall_rating" id="overall_rating" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Технические навыки</label>
              <div class="rating-stars">
                ${[1, 2, 3, 4, 5].map(rating => `
                  <button type="button" class="star-btn" data-rating="${rating}" onclick="app.setRating('technical_skills', ${rating})">
                    ⭐
                  </button>
                `).join('')}
              </div>
              <input type="hidden" name="technical_skills" id="technical_skills" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Коммуникационные навыки</label>
              <div class="rating-stars">
                ${[1, 2, 3, 4, 5].map(rating => `
                  <button type="button" class="star-btn" data-rating="${rating}" onclick="app.setRating('communication_skills', ${rating})">
                    ⭐
                  </button>
                `).join('')}
              </div>
              <input type="hidden" name="communication_skills" id="communication_skills" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Решение проблем</label>
              <div class="rating-stars">
                ${[1, 2, 3, 4, 5].map(rating => `
                  <button type="button" class="star-btn" data-rating="${rating}" onclick="app.setRating('problem_solving', ${rating})">
                    ⭐
                  </button>
                `).join('')}
              </div>
              <input type="hidden" name="problem_solving" id="problem_solving" required>
            </div>
            
            <div class="form-group">
              <label class="form-label">Комментарии и обратная связь</label>
              <textarea name="feedback" class="form-textarea" rows="4" placeholder="Детальная обратная связь для кандидата..."></textarea>
            </div>
            
            <div class="form-group">
              <label class="form-label">
                <input type="checkbox" name="recommend"> Рекомендую для найма
              </label>
            </div>
            
            <div class="modal-actions">
              <button type="button" class="btn btn--ghost" onclick="app.closeModal()">Отмена</button>
              <button type="submit" class="btn btn--primary">Завершить интервью</button>
            </div>
          </form>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
  }

  setRating(fieldName, rating) {
    document.getElementById(fieldName).value = rating;
    
    // Find the parent rating group for this field
    const field = document.getElementById(fieldName);
    const ratingGroup = field.closest('.form-group');
    const stars = ratingGroup.querySelectorAll('.star-btn');
    
    // Update star display for this specific group
    stars.forEach((star, index) => {
      star.classList.toggle('active', index < rating);
    });
  }

  submitInterviewRating(event, interviewId, candidateId) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const rating = {
      interview_id: interviewId,
      candidate_id: candidateId,
      overall_rating: parseInt(formData.get('overall_rating')),
      technical_skills: parseInt(formData.get('technical_skills')),
      communication_skills: parseInt(formData.get('communication_skills')),
      problem_solving: parseInt(formData.get('problem_solving')),
      feedback: formData.get('feedback'),
      recommend: formData.has('recommend'),
      completed_at: new Date().toISOString(),
      interviewer_id: this.currentUser.id,
      interviewer_name: this.currentUser.username
    };
    
    // Save rating to general ratings storage
    this.saveInterviewRating(rating);
    
    // Update candidate's profile with this rating
    this.updateCandidateProfileRating(candidateId, rating);
    
    // Update interview status
    this.updateCandidateStatus(interviewId, candidateId, 'completed');
    
    // Send notification to candidate
    this.addNotification(candidateId, {
      type: 'system',
      title: 'Интервью завершено',
      message: `Ваше интервью "${this.getInterviewById(interviewId).title}" было завершено. Вы получили оценку ${rating.overall_rating}/5 звезд. Обратная связь доступна в профиле.`,
      timestamp: new Date().toISOString()
    });
    
    // Close modal and refresh
    this.closeModal();
    this.showProfile();
    
    // Show success message
    this.showToast('Интервью успешно завершено и оценка сохранена в профиле кандидата!', 'success');
  }

  // Helper methods for data management
  getPublishedInterviews() {
    if (!this.currentUser) return [];
    
    try {
      // Check both old demo data and new interview data
      const publishedInterviews = localStorage.getItem('smock_published_interviews') || '[]';
      const regularInterviews = localStorage.getItem('smock_interviews') || '[]';
      
      const published = JSON.parse(publishedInterviews).filter(i => i.interviewer_id === this.currentUser.id);
      const regular = JSON.parse(regularInterviews).filter(i => i.createdBy === this.currentUser.id);
      
      // Combine both and normalize the structure
      const allInterviews = [...published, ...regular.map(interview => ({
        id: interview.id,
        title: interview.title,
        description: interview.description,
        type: interview.category,
        price: interview.price,
        interviewer_id: interview.createdBy,
        created_at: interview.createdAt,
        status: 'active'
      }))];
      
      return allInterviews;
    } catch {
      return [];
    }
  }

  getCandidatesForInterview(interviewId) {
    try {
      const applications = localStorage.getItem('smock_interview_applications') || '[]';
      const candidates = JSON.parse(applications).filter(c => c.interview_id === interviewId);
      
      // If no candidates found for this interview, create some demo candidates for newly created interviews
      if (candidates.length === 0 && this.getInterviewById(interviewId)) {
        this.createDemoCandidatesForInterview(interviewId);
        // Try again after creating demo candidates
        const newApplications = localStorage.getItem('smock_interview_applications') || '[]';
        return JSON.parse(newApplications).filter(c => c.interview_id === interviewId);
      }
      
      return candidates;
    } catch {
      return [];
    }
  }

  createDemoCandidatesForInterview(interviewId) {
    const demoCandidates = [
      {
        id: `candidate_${interviewId}_1`,
        interview_id: interviewId,
        username: 'Александр Новиков',
        email: 'alex.novikov@email.com',
        bio: 'Опытный разработчик с фокусом на современные технологии',
        experience_level: 'mid',
        applied_at: new Date().toISOString(),
        status: 'pending'
      },
      {
        id: `candidate_${interviewId}_2`,
        interview_id: interviewId,
        username: 'Елена Васильева',
        email: 'elena.vasileva@email.com',
        bio: 'Аналитик данных с опытом работы в больших проектах',
        experience_level: 'senior',
        applied_at: new Date().toISOString(),
        status: 'pending'
      }
    ];

    try {
      const existingApplications = localStorage.getItem('smock_interview_applications') || '[]';
      const applications = JSON.parse(existingApplications);
      applications.push(...demoCandidates);
      localStorage.setItem('smock_interview_applications', JSON.stringify(applications));
    } catch (error) {
      console.error('Error creating demo candidates:', error);
    }
  }

  getCandidatesCount(interviewId) {
    return this.getCandidatesForInterview(interviewId).length;
  }

  getCandidateById(candidateId) {
    try {
      // First try to get from applications (where most candidate data is)
      const applications = localStorage.getItem('smock_interview_applications') || '[]';
      const apps = JSON.parse(applications);
      const candidateFromApps = apps.find(app => app.id === candidateId);
      
      if (candidateFromApps) {
        return candidateFromApps;
      }
      
      // If not found in applications, try users
      const users = localStorage.getItem('smock_users') || '[]';
      const usersArray = JSON.parse(users);
      return usersArray.find(u => u.id === candidateId);
    } catch (error) {
      console.error('Error getting candidate:', error);
      return null;
    }
  }

  getInterviewById(interviewId) {
    try {
      // Check both published interviews and regular interviews
      const publishedInterviews = localStorage.getItem('smock_published_interviews') || '[]';
      const regularInterviews = localStorage.getItem('smock_interviews') || '[]';
      
      const published = JSON.parse(publishedInterviews);
      const regular = JSON.parse(regularInterviews);
      
      // First check published interviews
      let interview = published.find(i => i.id === interviewId);
      if (interview) return interview;
      
      // Then check regular interviews and normalize structure
      interview = regular.find(i => i.id === interviewId);
      if (interview) {
        return {
          id: interview.id,
          title: interview.title,
          description: interview.description,
          type: interview.category,
          price: interview.price,
          interviewer_id: interview.createdBy,
          created_at: interview.createdAt,
          status: 'active'
        };
      }
      
      return null;
    } catch {
      return null;
    }
  }

  updateCandidateProfileRating(candidateId, rating) {
    // Get current users
    const users = this.getUsers();
    
    // Find the candidate user
    const candidateIndex = users.findIndex(user => user.id === candidateId);
    if (candidateIndex === -1) return;
    
    // Initialize ratings array if it doesn't exist
    if (!users[candidateIndex].ratings) {
      users[candidateIndex].ratings = [];
    }
    
    // Add this rating to the candidate's profile
    users[candidateIndex].ratings.push(rating);
    
    // Calculate new average rating
    const ratings = users[candidateIndex].ratings;
    const avgRating = ratings.reduce((sum, r) => sum + r.overall_rating, 0) / ratings.length;
    users[candidateIndex].average_rating = parseFloat(avgRating.toFixed(1));
    
    // Save updated users
    localStorage.setItem('smock_users', JSON.stringify(users));
  }

  saveInterviewRating(rating) {
    try {
      const ratings = localStorage.getItem('smock_interview_ratings') || '[]';
      const ratingsArray = JSON.parse(ratings);
      ratingsArray.push(rating);
      localStorage.setItem('smock_interview_ratings', JSON.stringify(ratingsArray));
    } catch (error) {
      console.error('Error saving rating:', error);
    }
  }

  updateCandidateStatus(interviewId, candidateId, status) {
    try {
      const applications = localStorage.getItem('smock_interview_applications') || '[]';
      const applicationsArray = JSON.parse(applications);
      const application = applicationsArray.find(a => a.interview_id === interviewId && a.id === candidateId);
      if (application) {
        application.status = status;
        application.updated_at = new Date().toISOString();
        localStorage.setItem('smock_interview_applications', JSON.stringify(applicationsArray));
      }
    } catch (error) {
      console.error('Error updating candidate status:', error);
    }
  }

  closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
      // Check if this was a rating modal being cancelled
      const isRatingModal = modal.querySelector('.interview-rating-modal');
      if (isRatingModal) {
        // Restore any disabled buttons that were marked as "завершение..."
        const disabledButtons = document.querySelectorAll('button[disabled]');
        disabledButtons.forEach(button => {
          if (button.innerHTML === '⏳ Завершение...') {
            button.disabled = false;
            button.innerHTML = 'Завершить интервью';
          }
        });
      }
      
      modal.remove();
    }
  }

  showToast(message, type = 'info') {
    // Simple toast implementation
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 10000;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  initializeDemoData() {
    // Only initialize if user is logged in
    if (!this.currentUser) return;
    
    // Initialize demo users with ratings if they don't exist
    if (!localStorage.getItem('smock_users') || this.getCurrentUser() && !this.getCurrentUser().ratings) {
      const users = this.getUsers();
      const currentUserIndex = users.findIndex(u => u.id === this.currentUser.id);
      
      if (currentUserIndex !== -1) {
        // Add test ratings to current user
        users[currentUserIndex] = {
          ...users[currentUserIndex],
          ratings: [
            {
              interview_id: 'interview_1',
              candidate_id: this.currentUser.id,
              overall_rating: 4,
              technical_skills: 4,
              communication_skills: 5,
              problem_solving: 4,
              feedback: 'Отличное понимание React и современного JavaScript. Хорошие навыки решения проблем. Рекомендую для дальнейшего рассмотрения.',
              recommend: true,
              completed_at: new Date('2024-12-10').toISOString(),
              interviewer_id: 'interviewer_1',
              interviewer_name: 'Иван Петров'
            },
            {
              interview_id: 'interview_2',
              candidate_id: this.currentUser.id,
              overall_rating: 5,
              technical_skills: 5,
              communication_skills: 4,
              problem_solving: 5,
              feedback: 'Выдающиеся технические навыки в Python и Django. Очень быстро решает сложные архитектурные задачи. Определенно стоит нанимать!',
              recommend: true,
              completed_at: new Date('2024-12-12').toISOString(),
              interviewer_id: 'interviewer_2',
              interviewer_name: 'Мария Сидорова'
            },
            {
              interview_id: 'interview_3',
              candidate_id: this.currentUser.id,
              overall_rating: 4,
              technical_skills: 3,
              communication_skills: 4,
              problem_solving: 5,
              feedback: 'Хорошие навыки system design, но стоит поработать над глубиной знаний некоторых технологий. Отличные аналитические способности.',
              recommend: false,
              completed_at: new Date('2024-12-14').toISOString(),
              interviewer_id: 'interviewer_3',
              interviewer_name: 'Алексей Козлов'
            }
          ],
          average_rating: 4.3
        };
        
        localStorage.setItem('smock_users', JSON.stringify(users));
        // Update current user in memory
        this.currentUser = users[currentUserIndex];
        localStorage.setItem('smock_current_user', JSON.stringify(this.currentUser));
      }
    }
    
    // Initialize demo published interviews if they don't exist
    if (!localStorage.getItem('smock_published_interviews')) {
      const demoInterviews = [
        {
          id: 'interview_1',
          title: 'Frontend разработчик React',
          description: 'Техническое собеседование для позиции Middle Frontend разработчика. Обсудим React, TypeScript, состояние приложений.',
          type: 'Техническое',
          price: 3500,
          interviewer_id: this.currentUser.id,
          created_at: new Date('2024-12-10').toISOString(),
          status: 'active'
        },
        {
          id: 'interview_2', 
          title: 'Backend Python Developer',
          description: 'Интервью по разработке на Python, Django, API дизайн, архитектуре приложений.',
          type: 'Техническое',
          price: 4000,
          interviewer_id: this.currentUser.id,
          created_at: new Date('2024-12-12').toISOString(),
          status: 'active'
        },
        {
          id: 'interview_3',
          title: 'System Design собеседование',
          description: 'Проектирование высоконагруженных систем, архитектурные решения, масштабирование.',
          type: 'System Design',
          price: 5000,
          interviewer_id: this.currentUser.id,
          created_at: new Date('2024-12-14').toISOString(),
          status: 'active'
        }
      ];
      localStorage.setItem('smock_published_interviews', JSON.stringify(demoInterviews));
    }

    // Initialize demo interview applications
    if (!localStorage.getItem('smock_interview_applications')) {
      const demoApplications = [
        {
          id: 'candidate_1',
          interview_id: 'interview_1',
          username: 'Алексей Смирнов',
          email: 'alexey.smirnov@email.com',
          bio: '3 года опыта разработки на React, работал в стартапах',
          experience_level: 'mid',
          applied_at: new Date('2024-12-11').toISOString(),
          status: 'pending'
        },
        {
          id: 'candidate_2',
          interview_id: 'interview_1',
          username: 'Мария Петрова',
          email: 'maria.petrova@email.com',
          bio: 'Frontend разработчик с опытом работы в e-commerce проектах',
          experience_level: 'mid',
          applied_at: new Date('2024-12-12').toISOString(),
          status: 'pending'
        },
        {
          id: 'candidate_3',
          interview_id: 'interview_2',
          username: 'Дмитрий Иванов',
          email: 'dmitry.ivanov@email.com',
          bio: 'Backend разработчик Python/Django, 5 лет опыта',
          experience_level: 'senior',
          applied_at: new Date('2024-12-13').toISOString(),
          status: 'pending'
        },
        {
          id: 'candidate_4',
          interview_id: 'interview_3',
          username: 'Анна Козлова',
          email: 'anna.kozlova@email.com',
          bio: 'Tech Lead с опытом проектирования распределенных систем',
          experience_level: 'senior',
          applied_at: new Date('2024-12-14').toISOString(),
          status: 'pending'
        },
        {
          id: 'candidate_5',
          interview_id: 'interview_1',
          username: 'Игорь Соколов',
          email: 'igor.sokolov@email.com',
          bio: 'Junior разработчик, изучаю React и современные фронтенд технологии',
          experience_level: 'entry',
          applied_at: new Date('2024-12-15').toISOString(),
          status: 'pending'
        }
      ];
      localStorage.setItem('smock_interview_applications', JSON.stringify(demoApplications));
    }
  }

  formatDate(dateString) {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Неизвестно';
    }
  }

  editInterview(interviewId) {
    // Placeholder for interview editing functionality
    this.showToast('Редактирование интервью будет доступно в следующей версии', 'info');
  }

  startInterviewProcess(interviewId, candidateId) {
    // Placeholder for starting interview process
    this.showToast('Функция начала интервью будет доступна в следующей версии', 'info');
  }

  viewCandidateProfile(candidateId) {
    // Placeholder for viewing candidate profile
    this.showToast('Просмотр профиля кандидата будет доступен в следующей версии', 'info');
  }
}

// Initialize app when DOM is ready
const app = new SMockApp();
window.app = app; // Make app globally accessible for onclick handlers

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.initialize());
} else {
  app.initialize();
}
