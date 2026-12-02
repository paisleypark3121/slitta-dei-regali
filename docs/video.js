const { youtubeId = '', mp4 = '' } = window.videoConsegna || {};
const videoSlot = document.querySelector('#video-slot');

if (/^[\w-]{11}$/.test(youtubeId)) {
  const player = document.createElement('iframe');
  player.src = 'https://www.youtube-nocookie.com/embed/' + youtubeId;
  player.title = 'La slitta dei regali – video della consegna';
  player.allowFullscreen = true;
  player.loading = 'lazy';
  videoSlot.replaceChildren(player);
} else if (mp4) {
  const player = document.createElement('video');
  player.controls = true;
  player.preload = 'metadata';
  player.playsInline = true;
  player.src = mp4;
  player.setAttribute('aria-label', 'La slitta dei regali – video della consegna');
  videoSlot.replaceChildren(player);
}
