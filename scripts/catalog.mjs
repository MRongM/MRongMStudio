const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('[data-category]');

for (const button of filters.children) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const option of filters.children) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const card of cards) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    }
  });
}
filters.hidden = false;
