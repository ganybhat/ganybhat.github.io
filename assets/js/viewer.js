// Opens project screenshots in a dialog.
// Without JavaScript the links still open the full-size image.
(function () {
  const links = Array.from(document.querySelectorAll('.shot a'));
  const viewer = document.getElementById('viewer');

  if (!links.length || !viewer || typeof viewer.showModal !== 'function') {
    return;
  }

  const image = viewer.querySelector('img');
  const body = viewer.querySelector('.viewer-body');
  const caption = viewer.querySelector('.viewer-caption');
  let current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const text = link.closest('figure').querySelector('figcaption').textContent;

    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = `${current + 1} of ${links.length}: ${text}`;
    body.scrollTo(0, 0);
  }

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      // Let the browser handle "open in new tab" clicks.
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  viewer.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  viewer.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
      viewer.close();
    }
  });

  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      show(current - 1);
    } else if (event.key === 'ArrowRight') {
      show(current + 1);
    }
  });
})();
