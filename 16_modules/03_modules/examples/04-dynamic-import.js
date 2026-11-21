// Trả về Promise — load module theo yêu cầu
const mod = await import('./heavy-module.js');
mod.default(); // gọi default export

// Trong function/condition — được phép
if (featureFlag) {
  const mod = await import('./feature.js');
  mod.init();
}
