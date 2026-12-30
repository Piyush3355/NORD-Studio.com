const chapters = [...document.querySelectorAll('.chapters article')];
const images = [...document.querySelectorAll('.story-visual img')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const active = chapters.indexOf(entry.target);
      images.forEach((image, index) => { image.hidden = index !== active; });
    }
  }
}, { rootMargin: '-40% 0px -40% 0px' });
chapters.forEach(chapter => observer.observe(chapter));

// Reuse the original catalog's embedded viewer and scroll-lock behavior.
const roboticsLink = document.querySelector('.chapters [data-demo]');
roboticsLink.addEventListener('click', event => {
  const card = document.getElementById('catalog-card-04');
  if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  card.click();
  document.querySelector('.nord-viewer')?.addEventListener('close', () => roboticsLink.focus({preventScroll:true}), {once:true});
});
