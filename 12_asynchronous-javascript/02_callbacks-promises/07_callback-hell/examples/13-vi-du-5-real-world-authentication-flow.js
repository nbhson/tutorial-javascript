// ❌ Callback hell: login → getUser → getPreferences → render
function login(username, password, callback) {
  auth.authenticate(username, password, (err, token) => {
    if (err) return callback(err);
    user.get(token, (err, userData) => {
      if (err) return callback(err);
      prefs.get(userData.id, (err, preferences) => {
        if (err) return callback(err);
        callback(null, { user: userData, prefs: preferences });
      });
    });
  });
}

// ✅ Promise
function loginFlow(username, password) {
  return auth.authenticate(username, password)
    .then(token => user.get(token))
    .then(userData => prefs.get(userData.id))
    .then(preferences => ({ user: userData, prefs: preferences }));
}
