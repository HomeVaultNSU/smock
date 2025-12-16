// Simple test component to verify core functionality
export function TestComponent() {
  return `
    <div class="test-container" style="padding: 2rem; text-align: center;">
      <h1 style="color: var(--primary-color, #2563eb);">SMock Platform Test</h1>
      <p>If you can see this, the application is loading correctly!</p>
      
      <div class="button-test" style="margin: 2rem 0;">
        <button id="test-btn" class="btn btn--primary" style="margin: 1rem;">
          Click Me to Test
        </button>
        <button id="db-test-btn" class="btn btn--secondary" style="margin: 1rem;">
          Test Database
        </button>
      </div>
      
      <div id="test-output" style="margin-top: 2rem; padding: 1rem; background: #f3f4f6; border-radius: 8px;">
        <p>Output will appear here...</p>
      </div>
    </div>
  `;
}

export function initTestComponent() {
  const testBtn = document.getElementById('test-btn');
  const dbTestBtn = document.getElementById('db-test-btn');
  const output = document.getElementById('test-output');
  
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      output.innerHTML = `
        <p style="color: green;">✅ Button click works!</p>
        <p>JavaScript is functioning correctly.</p>
      `;
    });
  }
  
  if (dbTestBtn) {
    dbTestBtn.addEventListener('click', async () => {
      try {
        // Import and test database
        const { database } = await import('../services/database.js');
        
        output.innerHTML = '<p>Testing database...</p>';
        
        await database.initialize();
        
        // Test insert
        const userId = database.insert('users', {
          email: 'test@example.com',
          username: 'testuser'
        });
        
        // Test find
        const user = database.findOne('users', 'email = ?', ['test@example.com']);
        
        output.innerHTML = `
          <p style="color: green;">✅ Database test successful!</p>
          <p>User ID: ${userId}</p>
          <p>Found user: ${user ? user.username : 'Not found'}</p>
          <p>Database is working with localStorage.</p>
        `;
      } catch (error) {
        output.innerHTML = `
          <p style="color: red;">❌ Database test failed:</p>
          <p>${error.message}</p>
        `;
      }
    });
  }
}
