const user = new Proxy(
  { email: '', password: '' },
  {
    set(target, key, value) {
      if (key === 'email' && !value.includes('@')) {
        throw new TypeError('Email phải chứa @');
      }
      if (key === 'password' && value.length < 6) {
        throw new TypeError('Mật khẩu tối thiểu 6 ký tự');
      }
      target[key] = value;
      updateValidationUI(key, value);
      return true;
    }
  }
);
