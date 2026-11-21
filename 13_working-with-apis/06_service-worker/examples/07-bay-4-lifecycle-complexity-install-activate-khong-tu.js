// SW cũ vẫn active cho đến khi:
// 1. Tất cả clients đóng
// 2. Gọi self.skipWaiting() trong install
// 3. Gọi self.clients.claim() trong activate
