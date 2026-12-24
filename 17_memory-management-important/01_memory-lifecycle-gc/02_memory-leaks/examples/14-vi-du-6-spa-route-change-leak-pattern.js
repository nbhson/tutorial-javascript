class Router {
  constructor() {
    this.currentCleanup = null;
  }
  navigate(path) {
    // Cleanup trang cũ
    if (this.currentCleanup) this.currentCleanup();
    
    // Setup trang mới
    this.currentCleanup = this.setupPage(path);
  }
  setupPage(path) {
    const btn = document.getElementById('action-btn');
    const handler = () => console.log('action');
    btn.addEventListener('click', handler);
    
    const timer = setInterval(() => console.log('tick'), 1000);
    
    // Return cleanup function
    return () => {
      btn.removeEventListener('click', handler);
      clearInterval(timer);
    };
  }
}
