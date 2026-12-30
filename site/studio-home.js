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

const dialog = document.querySelector('dialog');
document.querySelectorAll('[data-demo]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const title = link.querySelector('h3')?.textContent || link.textContent;
    document.querySelector('#demo-title').textContent = title.replace('↗', '').trim();
    const frame = document.createElement('iframe');
    frame.title = document.querySelector('#demo-title').textContent;
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    frame.src = link.href;
    frame.addEventListener('load', () => {
      frame.contentDocument?.addEventListener('keydown', key => {
        if (key.key === 'Escape' && !key.defaultPrevented) dialog.close();
      });
    });
    dialog.append(frame);
    dialog.showModal();
  });
});
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => dialog.querySelector('iframe')?.remove());
