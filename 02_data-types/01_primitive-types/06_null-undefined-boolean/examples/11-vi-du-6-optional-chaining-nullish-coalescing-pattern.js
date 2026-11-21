const company = {
  name: "F8",
  address: {
    city: "Hà Nội",
    // không có street
  }
};

// Optional chaining (?.) — an toàn truy cập nested property
const street = company?.address?.street;   // undefined — không lỗi
const city = company?.address?.city;        // "Hà Nội"
const country = company?.address?.country?.name; // undefined — safe

// Nullish coalescing (??) — default value
const displayStreet = company?.address?.street ?? "Chưa cập nhật";
console.log(displayStreet); // "Chưa cập nhật"

// Kết hợp: pattern phổ biến trong React/API handling
const userCity = user?.profile?.address?.city ?? "Không có thành phố";
