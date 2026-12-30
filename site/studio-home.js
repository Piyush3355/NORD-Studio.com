import {drawChair} from './chair-study.js';
const chapters = [...document.querySelectorAll('.chapters article')];
const images = [...document.querySelectorAll('.story-visual img')];
const pin = document.querySelector('#act-1-pin');
const story = document.querySelector('.story');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const study = document.querySelector('#chair-study');
const chairCanvas = study.querySelector('canvas');
let previousPose = '';
let pending = false;

function paintSlides() {
  pending = false;
  const height = window.innerHeight;
  const bounds = chapters.map(chapter => chapter.getBoundingClientRect());
  const pinBounds = pin.parentElement.getBoundingClientRect();
  const range = pinBounds.height - pin.offsetHeight;
  // Let the original logo and intro finish before revealing the chair.
  const progress = range > 0 ? -pinBounds.top / range : 0;
  const reveal = clamp((progress - .35) / .10, 0, 1);
  const pose = reducedMotion.matches ? .12 : clamp((progress - .40) / .60, 0, 1);
  study.style.opacity = reveal.toFixed(3);
  study.setAttribute('aria-hidden', String(reveal < .5));
  if (reveal && pinBounds.bottom > 0) {
    const key = [pose.toFixed(3),chairCanvas.clientWidth,chairCanvas.clientHeight].join('/');
    if (key !== previousPose) {drawChair(chairCanvas,pose);previousPose=key;}
  }
  if (bounds.at(-1).bottom < 0 || bounds[0].top > height) return;

  const centers = bounds.map(rect => rect.top + rect.height / 2);
  const focus = height / 2;
  const next = centers.findIndex(center => center >= focus);
  const left = next < 0 ? centers.length - 1 : Math.max(0, next - 1);
  const blend = next > left ? clamp((focus - centers[left]) / (centers[next] - centers[left]), 0, 1) : 0;
  const position = reducedMotion.matches ? Math.round(left + blend) : left + blend;
  chapters.forEach((chapter, index) => {
    const offset = clamp(index - position, -1, 1);
    const image = images[index];
    image.hidden = Math.abs(index - position) >= 1;
    image.style.setProperty('--offset', offset.toFixed(4));
    image.style.setProperty('--distance', Math.abs(offset).toFixed(4));
    image.style.zIndex = String(index + 1);
    image.style.opacity = index <= position ? '1' : String(1 - offset);
    const passage = clamp((centers[index] - focus) / ((height + bounds[index].height) / 2), -1, 1);
    chapter.style.setProperty('--passage', reducedMotion.matches ? 0 : passage.toFixed(4));
  });
}
function scheduleSlides() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(paintSlides);
  }
}
addEventListener('scroll', scheduleSlides, {passive:true});
addEventListener('resize', scheduleSlides);
addEventListener('load', scheduleSlides);
reducedMotion.addEventListener('change', scheduleSlides);
new ResizeObserver(scheduleSlides).observe(story);
scheduleSlides();

// Reuse the original catalog's embedded viewer and scroll-lock behavior.
const roboticsLink = document.querySelector('.chapters [data-demo]');
roboticsLink.addEventListener('click', event => {
  const card = document.getElementById('catalog-card-04');
  if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  card.click();
  document.querySelector('.nord-viewer')?.addEventListener('close', () => roboticsLink.focus({preventScroll:true}), {once:true});
});
