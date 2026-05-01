import './style.css';
import { HeroScene } from './scenes/heroScene';
import { initScrollAnimations, initSmoothScroll, initNavScroll, initCounterAnimation } from './components/scrollAnimations';
import { initNavigation } from './components/navigation';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initNavScroll();
  initSmoothScroll();
  initScrollAnimations();
  initCounterAnimation();

  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement;
  if (canvas) {
    const heroScene = new HeroScene(canvas);
    heroScene.animate();
  }

  const investorForm = document.getElementById('investor-form');
  investorForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = investorForm.querySelector('button[type="submit"]') as HTMLButtonElement;
    if (btn) {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#22c55e';
      setTimeout(() => {
        btn.textContent = 'Send Investor Inquiry';
        btn.style.background = '';
        (investorForm as HTMLFormElement).reset();
      }, 3000);
    }
  });

  const clientForm = document.getElementById('client-form');
  clientForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = clientForm.querySelector('button[type="submit"]') as HTMLButtonElement;
    if (btn) {
      btn.textContent = '✓ Request Received!';
      btn.style.background = '#22c55e';
      setTimeout(() => {
        btn.textContent = 'Get Started Today';
        btn.style.background = '';
        (clientForm as HTMLFormElement).reset();
      }, 3000);
    }
  });
});
