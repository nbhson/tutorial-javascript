// ❌ Callback
function getPostComments(postId, callback) {
  fetch(`/api/posts/${postId}`, (err, post) => {
    if (err) return callback(err);
    fetch(`/api/comments?post=${postId}`, (err, comments) => {
      if (err) return callback(err);
      callback(null, { post, comments });
    });
  });
}

// ✅ Promise
function getPostComments(postId) {
  return fetch(`/api/posts/${postId}`)
    .then(post => fetch(`/api/comments?post=${postId}`).then(comments => ({ post, comments })));
}
