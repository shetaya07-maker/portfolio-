// Application entry point: Ahmed Shetaya, Full-Stack Developer portfolio
import { initI18n } from './components/i18n-controller.js';
import { PERSONAL_INFO } from './data/personal-info.js';
import { initMicroFx } from './animations/micro-fx.js';
import { initScrollEffects } from './animations/scroll-effects.js';
import { initHeroParallax } from './animations/hero-parallax.js';
import { initHeroCanvas } from './animations/hero-canvas.js';
import { initAudioManager } from './media/audio-manager.js';
import { initVideoLoader } from './media/video-loader.js';
import { initMindsetSection } from './components/mindset-section.js';
import { initSections } from './components/sections.js';
import { initContactHub } from './components/contact-hub.js';
import { initNarrator } from './components/narrator.js';
import { initThreeWorld } from './animations/three-world.js';

const getLang = initI18n();

const portraitImg = document.getElementById('hero-portrait-img');
const portraitNote = document.getElementById('portrait-slot-note');
if (portraitImg && PERSONAL_INFO.portraitSrc) {
  portraitImg.src = encodeURI(PERSONAL_INFO.portraitSrc);
}
if (portraitNote) {
  portraitNote.hidden = !PERSONAL_INFO.portraitIsPlaceholder;
}

initMicroFx();
initAudioManager();
initHeroParallax();
initHeroCanvas();
initMindsetSection(getLang);
initSections(getLang);
initVideoLoader();
initContactHub(getLang);
initNarrator(getLang);
initScrollEffects();
initThreeWorld();
