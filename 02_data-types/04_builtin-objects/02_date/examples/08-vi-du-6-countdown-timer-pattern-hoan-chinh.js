function startCountdown(targetISO, renderFn) {
  const target = new Date(targetISO);
  const timer = setInterval(() => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) {
      clearInterval(timer);
      renderFn("Hết giờ!");
      return;
    }
    const d = Math.floor(diff / 86_400_000);
    const h = Math.floor((diff % 86_400_000) / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1000);
    renderFn(`${d}d ${h}h ${m}m ${s}s`);
  }, 1000);
}

// startCountdown("2026-02-17T00:00:00+07:00", console.log);
// → "150d 8h 23m 10s" cập nhật mỗi giây
