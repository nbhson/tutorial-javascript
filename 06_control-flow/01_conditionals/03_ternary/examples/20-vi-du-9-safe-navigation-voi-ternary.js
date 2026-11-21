const user = { profile: { name: "Sơn" } };
const userName = user && user.profile ? user.profile.name : "Không có dữ liệu";
console.log(userName); // "Sơn"

const emptyUser = {};
const emptyName = emptyUser && emptyUser.profile ? emptyUser.profile.name : "Không có dữ liệu";
console.log(emptyName); // "Không có dữ liệu"
