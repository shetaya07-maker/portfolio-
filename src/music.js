// v9: background music with a visible ON/OFF button. Starts only after a click (browser rule).
(() => {
  'use strict';
  const BASE = 0.22;
  const old = document.getElementById('snd');
  if (old) old.hidden = true; // replaced by the labeled button below
  const audio = new Audio('assets/audio/ambient-loop.mp3');
  audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
  const dock = document.querySelector('.audio-dock') || document.body;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'music-btn'; btn.className = 'music-btn';
  btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = '<span class="eq" aria-hidden="true"><b></b><b></b><b></b><b></b></span><span class="music-txt">MUSIC OFF</span>';
  dock.insertBefore(btn, dock.firstChild);
  let want = false, target = 0, touched = false;
  function sync() {
    btn.classList.toggle('on', want);
    btn.setAttribute('aria-pressed', String(want));
    btn.querySelector('.music-txt').textContent = want ? 'MUSIC ON' : (touched ? 'MUSIC OFF' : 'TAP FOR MUSIC \u266A');
    target = !want ? 0 : BASE;
  }
  setInterval(() => { // smooth fade toward target volume
    const v = audio.volume;
    const nv = v + Math.max(-0.02, Math.min(0.02, target - v));
    audio.volume = Math.max(0, Math.min(1, nv));
    if (!want && audio.volume <= 0.001 && !audio.paused) audio.pause();
  }, 60);
  btn.addEventListener('click', () => {
    touched = true;
    want = !want;
    if (want) { const p = audio.play(); if (p && p.catch) p.catch(() => { want = false; sync(); }); }
    sync();
  });
  // M toggles music
  window.addEventListener('keydown', (e) => { if ((e.key === 'm' || e.key === 'M') && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || '')) btn.click(); });
  sync();
})();
