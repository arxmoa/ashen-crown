import { mountApp } from './ui/app-view.js';

const root = document.getElementById('app');
if (root) {
  mountApp(root);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
