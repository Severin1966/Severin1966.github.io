const photos = [...document.querySelectorAll('.woodcraft-photo')];
const viewer = document.querySelector('.woodcraft-viewer');
const large = viewer.querySelector('.woodcraft-large');
const caption = viewer.querySelector('#photo-caption');
const count = viewer.querySelector('.woodcraft-count');
let active = 0;
let trigger;

for (const photo of photos) {
  const img = photo.querySelector('img');
  img.dataset.altSl = img.alt;
}

function refreshLanguage() {
  const altKey = document.documentElement.lang === 'en' ? 'altEn' : 'altSl';
  for (const photo of photos) {
    const img = photo.querySelector('img');
    img.alt = img.dataset[altKey];
  }
  if (viewer.open) describePhoto();
}

function describePhoto() {
  const title = photos[active].querySelector('img').alt;
  large.alt = title;
  caption.textContent = title;
}

function showPhoto(index) {
  active = (index + photos.length) % photos.length;
  large.src = photos[active].href;
  count.textContent = `${active + 1} / ${photos.length}`;
  describePhoto();
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = photo;
    showPhoto(index);
    viewer.showModal();
  });
});

viewer.querySelector('.woodcraft-close').addEventListener('click', () => viewer.close());
viewer.querySelector('.woodcraft-prev').addEventListener('click', () => showPhoto(active - 1));
viewer.querySelector('.woodcraft-next').addEventListener('click', () => showPhoto(active + 1));
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(active + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
viewer.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
document.getElementById('lang').addEventListener('click', refreshLanguage);
refreshLanguage();
