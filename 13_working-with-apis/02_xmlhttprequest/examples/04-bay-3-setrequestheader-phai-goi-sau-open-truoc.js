xhr.open("POST", url);
xhr.setRequestHeader("Content-Type", "application/json"); // ✅ đúng
// xhr.open(...) phải trước setRequestHeader
