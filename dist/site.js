const looks = [
  { name: 'Botanical Ankara', type: 'Ankara', fabric: 'Leaf-print fabric', image: 1, alt: 'Woman in a leaf-print Ankara gown with flared sleeves and a matching head wrap', description: 'A sweeping leaf print runs from the matching head wrap down to the flared hem, with dramatic bell sleeves framing the fitted gown.' },
  { name: 'Gold Print Puff Sleeves', type: 'Aso Ebi', fabric: 'Contrasting print and solid panels', image: 2, alt: 'Woman in a black bodice and gold printed puff sleeves and skirt', description: 'For a coordinated aso ebi group, try using the shared print on the sleeves and skirt with a solid bodice to highlight the silhouette.' },
  { name: 'Plum Evening Gown', type: 'Aso Ebi', fabric: 'Tonal occasionwear', image: 3, alt: 'Woman in a full plum evening gown with a matching head wrap', description: 'A fitted bodice and full skirt are one way to style a shared aso ebi fabric. A matching head wrap carries the colour through the whole look.' },
  { name: 'Off-the-Shoulder Print Dress', type: 'Ankara', fabric: 'Warm-toned African print', image: 4, alt: 'Woman in a gold and brown printed dress with an off-the-shoulder neckline', description: 'A gathered neckline and belted waist give structure to a bold gold and brown print.' },
  { name: 'Gold Bridal Portrait', type: 'Bridal', fabric: 'Gold embroidery', image: 5, alt: 'Nigerian bride in gold-embroidered attire with a matching veil', description: 'Large gold motifs stand out beneath a sheer veil, with a matching head wrap bringing the bridal look together.' },
];

const cards = document.querySelector('[data-cards]');
const count = document.querySelector('[data-count]');
const dialog = document.querySelector('#piece-dialog');

function openLook(look) {
  const link = new URL('./', window.location.href);
  link.searchParams.set('piece', look.name);
  link.hash = 'fitting';
  dialog.querySelector('.dialog-body').innerHTML = `
    <img src="assets/editorial-${look.image}.webp" alt="${look.alt}">
    <div><p class="eyebrow">${look.type} · ${look.fabric}</p>
    <h2 id="piece-title">${look.name}</h2><p>${look.description}</p>
    <a class="button" href="${link.href}">Plan a fitting <span>↗</span></a></div>`;
  dialog.showModal();
}

function renderLooks(category) {
  const visible = looks.filter(look => category === 'All' || look.type === category);
  cards.innerHTML = visible.map(look => `
    <article class="card">
      <button class="card-image" type="button" data-look="${look.image}" aria-label="View ${look.name}">
        <img src="assets/editorial-${look.image}.webp" alt="${look.alt}" loading="lazy">
      </button>
      <div class="card-copy"><p class="eyebrow">${look.type}</p><h3>${look.name}</h3>
      <p>${look.fabric}</p>
      <button type="button" data-look="${look.image}" aria-label="View details for ${look.name}">View details ↗</button></div>
    </article>`).join('');
  if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'style' : 'styles'}`;
}

renderLooks('All');
cards.addEventListener('click', event => {
  const button = event.target.closest('[data-look]');
  if (button) openLook(looks[Number(button.dataset.look) - 1]);
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  renderLooks(button.dataset.filter);
}));

const form = document.querySelector('#fitting-form');
if (form) {
  const status = document.querySelector('#form-status');
  try {
    const saved = JSON.parse(localStorage.getItem('adara-fitting') || '{}');
    for (const input of form.querySelectorAll('[name]')) {
      const value = saved[input.name];
      if (typeof value !== 'string') continue;
      if (input === form.elements.occasion && !Array.from(input.options).some(option => option.value === value)) continue;
      input.value = value;
    }
  } catch {
    status.textContent = 'A saved brief couldn’t be loaded on this device.';
  }

  const selected = new URLSearchParams(location.search).get('piece');
  const look = looks.find(item => item.name === selected);
  if (look) {
    form.elements.occasion.value = look.type;
    const note = `I’d like to use ${look.name} as a style reference.`;
    if (!form.elements.notes.value.includes(note)) {
      form.elements.notes.value = [note, form.elements.notes.value].filter(Boolean).join('\n');
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      localStorage.setItem('adara-fitting', JSON.stringify(Object.fromEntries(new FormData(form))));
      status.textContent = 'Your fitting brief is saved on this device.';
    } catch {
      status.textContent = 'This browser couldn’t save your brief. Your entries are still in the form.';
    }
  });
}

const reviewList = document.querySelector('#review-list');
if (reviewList) {
  const controls = document.querySelector('.review-controls');
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-review-step]');
    if (!button) return;

    const [first, second] = reviewList.children;
    const cardStep = second.offsetLeft - first.offsetLeft;
    reviewList.scrollBy({ left: cardStep * Number(button.dataset.reviewStep) });
  });
  controls.hidden = false;
}
