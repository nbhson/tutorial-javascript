const video = document.querySelector('video');

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    video.pause();
    console.log('Video paused (tab hidden)');
  } else {
    video.play();
    console.log('Video resumed (tab visible)');
  }
});
