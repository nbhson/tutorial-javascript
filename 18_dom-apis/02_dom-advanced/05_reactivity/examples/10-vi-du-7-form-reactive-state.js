const formState = new Proxy(
  { username: '', email: '', errors: {} },
  {
    set(target, key, value) {
      target[key] = value;
      if (key === 'email') {
        target.errors.email = value.includes('@') ? '' : 'Email invalid';
      }
      if (key === 'username') {
        target.errors.username = value.length >= 3 ? '' : 'Username tối thiểu 3 ký tự';
      }
      updateErrorDisplay(target.errors);
      return true;
    }
  }
);
