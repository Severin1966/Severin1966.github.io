const screenshotLinks = document.querySelectorAll('.app-shot-link');
const screenshotDialog = document.querySelector('.app-shot-dialog');
const largeScreenshot = screenshotDialog.querySelector('.app-shot-large');
const screenshotCaption = screenshotDialog.querySelector('#app-shot-caption');
let screenshotTrigger;

for (const link of screenshotLinks) {
  const img = link.querySelector('img');
  img.dataset.altSl = img.alt;
  link.addEventListener('click', event => {
    if (!screenshotDialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    screenshotTrigger = link;
    largeScreenshot.src = link.href;
    largeScreenshot.alt = img.alt;
    screenshotCaption.textContent = img.alt;
    screenshotDialog.showModal();
  });
}

function updateScreenshotLanguage() {
  const key = document.documentElement.lang === 'en' ? 'altEn' : 'altSl';
  for (const link of screenshotLinks) {
    const img = link.querySelector('img');
    img.alt = img.dataset[key];
  }
}

screenshotDialog.querySelector('.app-shot-close').addEventListener('click', () => screenshotDialog.close());
screenshotDialog.addEventListener('click', event => {
  if (event.target === screenshotDialog) {
    const box = screenshotDialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      screenshotDialog.close();
    }
  }
});
screenshotDialog.addEventListener('close', () => screenshotTrigger?.focus({ preventScroll: true }));
document.getElementById('lang').addEventListener('click', updateScreenshotLanguage);
updateScreenshotLanguage();
