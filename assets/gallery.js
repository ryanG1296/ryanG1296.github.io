const viewer = document.querySelector('.image-dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let lastTrigger;
  document.querySelectorAll('.screenshot-button').forEach(button => {
    button.addEventListener('click', () => {
      lastTrigger = button;
      image.src = button.dataset.full;
      image.alt = button.querySelector('img').alt;
      caption.textContent = button.closest('figure').querySelector('figcaption').textContent;
      viewer.showModal();
    });
  });
  viewer.querySelector('.dialog-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) {
      const r = viewer.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => lastTrigger?.focus());
}
