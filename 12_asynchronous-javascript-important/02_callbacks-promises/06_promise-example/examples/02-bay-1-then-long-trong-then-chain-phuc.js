// ❌ Nested then — khó đọc
.getUsersByIds(userIds).then((users) => ({ users, comments }))

// ✅ Flatten với Promise.all
Promise.all([getComments(), getUsersByIds(userIds)]).then(([comments, users]) => ...)
