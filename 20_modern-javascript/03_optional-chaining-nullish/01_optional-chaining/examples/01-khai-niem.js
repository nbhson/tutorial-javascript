// Trước ES2020
const city = user && user.address && user.address.city;

// ES2020+
const city = user?.address?.city;
