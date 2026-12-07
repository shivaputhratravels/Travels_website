// The catalog uses the package routes declared in the page markup.
const templeFilters = document.querySelector('.temple-tours-filters');
const templeGrid = document.getElementById('temple-package-grid');
const templeStatus = document.querySelector('.temple-tours-status');
const templeCards = [...templeGrid.querySelectorAll('[data-temple-categories]')];

templeFilters.addEventListener('click', (event) => {
  const filter = event.target.closest('button[data-temple-filter]');
  if (!filter) return;

  for (const button of templeFilters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === filter));
  }

  const category = filter.dataset.templeFilter;
  let visible = 0;
  for (const card of templeCards) {
    card.hidden = category !== 'all' && !card.dataset.templeCategories.split(' ').includes(category);
    if (!card.hidden) visible++;
  }

  templeStatus.textContent = `${visible} ${visible === 1 ? 'option' : 'options'} · ${filter.textContent.trim()}`;
});

// Keep the original package image unless its host fails to deliver it.
for (const img of templeGrid.querySelectorAll('.pkg-img-wrap img')) {
  if (img.src.startsWith('https:') && !img.naturalWidth) {
    img.classList.add('temple-image-loading');
    img.addEventListener('load', () => img.classList.remove('temple-image-loading'), { once: true });
  }

  const useFallback = () => {
    img.alt = '';
    img.src = '../images/outstation/temple.webp';
  };

  img.addEventListener('error', useFallback, { once: true });
  if (img.complete && !img.naturalWidth) {
    img.removeEventListener('error', useFallback);
    useFallback();
  }
}
