(() => {
  const CATS = [
    { key: 'all', label: 'All Work' },
    { key: 'weddings', label: 'Weddings' },
    { key: 'receptions', label: 'Receptions' },
    { key: 'ceremonies', label: 'Ceremonies' },
    { key: 'florals', label: 'Florals' },
    { key: 'tablescapes', label: 'Tablescapes' },
  ];
  const catLabel = Object.fromEntries(CATS.map(c => [c.key, c.label]));

  const ITEMS = [
    { cat: 'weddings', title: 'The Hollis Wedding' },
    { cat: 'florals', title: 'Blush & Amber Arch' },
    { cat: 'tablescapes', title: 'Long Table, Candlelight' },
    { cat: 'ceremonies', title: 'Garden Ceremony' },
    { cat: 'receptions', title: 'Barn Reception Glow' },
    { cat: 'florals', title: 'Trailing Centerpiece' },
    { cat: 'weddings', title: 'A Coastal Celebration' },
    { cat: 'tablescapes', title: 'Terracotta Place Settings' },
    { cat: 'receptions', title: 'Dance Floor Draping' },
    { cat: 'ceremonies', title: 'Aisle in Bloom' },
    { cat: 'florals', title: 'Autumn Bouquet' },
    { cat: 'tablescapes', title: 'Head Table Styling' },
  ].map((item, i) => ({ ...item, id: `g-${item.cat}-${i}`, src: null }));

  let active = 'all';
  let pendingTile = null;

  const filterEl = document.querySelector('.filters');
  const gridEl = document.getElementById('tileGrid');
  const fileInput = document.getElementById('fileInput');

  function renderFilters() {
    filterEl.innerHTML = '';
    CATS.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (c.key === active ? ' active' : '');
      btn.textContent = c.label;
      btn.addEventListener('click', () => { active = c.key; renderFilters(); renderGrid(); });
      filterEl.appendChild(btn);
    });
  }

  function visibleItems() {
    return active === 'all' ? ITEMS : ITEMS.filter(t => t.cat === active);
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    visibleItems().forEach(item => {
      const fig = document.createElement('figure');
      fig.className = 'tile';

      const frame = document.createElement('div');
      frame.className = 'tile-frame';

      if (item.src) {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title;
        frame.appendChild(img);
      } else {
        const ph = document.createElement('span');
        ph.className = 'tile-placeholder';
        ph.textContent = '+ Add a photo';
        frame.appendChild(ph);
      }

      frame.addEventListener('click', () => {
        if (item.src) {
          openLightbox(item.id);
        } else {
          pendingTile = item;
          fileInput.value = '';
          fileInput.click();
        }
      });

      fig.appendChild(frame);

      const caption = document.createElement('figcaption');
      caption.className = 'tile-caption';
      const title = document.createElement('span');
      title.className = 'tile-caption-title';
      title.textContent = item.title;
      const cat = document.createElement('span');
      cat.className = 'tile-caption-cat';
      cat.textContent = catLabel[item.cat];
      caption.appendChild(title);
      caption.appendChild(cat);
      fig.appendChild(caption);

      gridEl.appendChild(fig);
    });
  }

  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file || !pendingTile) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingTile.src = reader.result;
      pendingTile = null;
      renderGrid();
    };
    reader.readAsDataURL(file);
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCounter = document.getElementById('lbCounter');
  let lbList = [];
  let lbIndex = 0;

  function openLightbox(id) {
    lbList = visibleItems().filter(t => t.src);
    const idx = lbList.findIndex(t => t.id === id);
    lbIndex = Math.max(0, idx);
    showLightbox();
    lightbox.hidden = false;
  }

  function showLightbox() {
    const cur = lbList[lbIndex];
    if (!cur) return;
    lbImg.src = cur.src;
    lbTitle.textContent = cur.title;
    lbCounter.textContent = `${lbIndex + 1} / ${lbList.length}`;
  }

  function closeLightbox() { lightbox.hidden = true; }
  function navLightbox(dir) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    showLightbox();
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', (e) => { e.stopPropagation(); navLightbox(-1); });
  document.getElementById('lbNext').addEventListener('click', (e) => { e.stopPropagation(); navLightbox(1); });
  document.getElementById('lbContent').addEventListener('click', (e) => e.stopPropagation());
  lightbox.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') navLightbox(1);
    else if (e.key === 'ArrowLeft') navLightbox(-1);
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const thankYou = document.getElementById('thankYou');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.hidden = true;
    thankYou.hidden = false;
  });

  renderFilters();
  renderGrid();
})();
