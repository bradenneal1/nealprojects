/* Neal Projects — Navigation, Filtering & Lightbox Gallery */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('open');
    });
  }

  // Location Filter Buttons (New Projects)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-location]');
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
          if (filter === 'all' || card.dataset.location === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Lightbox Modal Engine
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;

  const lbImg = document.getElementById('lb-image');
  const lbTitle = document.getElementById('lb-title');
  const lbCounter = document.getElementById('lb-counter');
  const lbThumbs = document.getElementById('lb-thumbs');
  const btnClose = document.getElementById('lb-close');
  const btnPrev = document.getElementById('lb-prev');
  const btnNext = document.getElementById('lb-next');

  let currentImages = [];
  let currentIndex = 0;

  function renderLightbox() {
    if (!currentImages.length) return;
    lbImg.src = currentImages[currentIndex];
    lbCounter.textContent = `${currentIndex + 1} of ${currentImages.length}`;

    lbThumbs.innerHTML = '';
    if (currentImages.length > 1) {
      currentImages.forEach((src, idx) => {
        const t = document.createElement('img');
        t.src = src;
        t.className = 'lb-thumb' + (idx === currentIndex ? ' active' : '');
        t.alt = `Thumbnail ${idx + 1}`;
        t.addEventListener('click', () => {
          currentIndex = idx;
          renderLightbox();
        });
        lbThumbs.appendChild(t);
      });
    }
    btnPrev.style.display = currentImages.length > 1 ? 'block' : 'none';
    btnNext.style.display = currentImages.length > 1 ? 'block' : 'none';
  }

  function openLightbox(title, images, startIndex = 0) {
    currentImages = images;
    currentIndex = startIndex;
    lbTitle.textContent = title;
    renderLightbox();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    renderLightbox();
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    renderLightbox();
  }

  document.querySelectorAll('[data-gallery]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const title = trigger.dataset.title || 'Project Gallery';
      const images = JSON.parse(trigger.dataset.gallery);
      openLightbox(title, images, 0);
    });
  });

  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', prevImage);
  btnNext.addEventListener('click', nextImage);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('lb-stage')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });
});
