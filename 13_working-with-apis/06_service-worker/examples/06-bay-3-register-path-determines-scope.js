// Register tại / → SW control toàn bộ site
navigator.serviceWorker.register("/sw.js");

// Register tại /app/ → SW chỉ control /app/ subdirectory
navigator.serviceWorker.register("/app/sw.js");
