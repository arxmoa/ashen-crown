import { mountApp } from './ui/app-view.js';
import { initAmbientCanvas } from './ui/ambient-canvas.js';

const canvas = document.getElementById('ambient-canvas');
const ambientTheme = initAmbientCanvas(canvas);

const root = document.getElementById('app');
if (root) {
  mountApp(root, ambientTheme);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
