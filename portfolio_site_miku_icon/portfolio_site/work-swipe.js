(() => {
  const work = document.querySelector('[data-work-next]');
  const track = work?.querySelector('.contest-slides');
  if (!track) return;
  let start = null;

  if (track.hasAttribute('data-work-slides')) initializeSlides(track);

  function initializeSlides(track) {
    const slides = Array.from(track.children);
    const buttons = Array.from(work.querySelectorAll('.contest-switcher button'));
    let active = 0;

    function showSlide(index) {
      if (index === active) return;
      if (slides[active].contains(document.activeElement)) buttons[index].focus({ preventScroll: true });

      active = index;
      track.dataset.activeSlide = String(index);
      slides.forEach((slide, position) => slide.toggleAttribute('inert', position !== index));
      buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    }

    buttons.forEach((button, index) => button.addEventListener('click', () => showSlide(index)));
    work.addEventListener('work-navigate', (event) => {
      const next = active + (event.detail === 'next' ? 1 : -1);
      if (next < 0 || next >= slides.length) return;

      event.preventDefault();
      showSlide(next);
    });

    if (location.hash === '#work-previous') showSlide(slides.length - 1);
  }

  function move(direction) {
    const event = new CustomEvent('work-navigate', { cancelable: true, detail: direction });
    return !work.dispatchEvent(event);
  }

  work.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });

  work.addEventListener('touchcancel', () => {
    start = null;
  });

  work.addEventListener('touchend', (event) => {
    const origin = start;
    start = null;
    if (!origin || event.touches.length || !event.cancelable) return;

    const end = Array.from(event.changedTouches).find((touch) => touch.identifier === origin.identifier);
    if (!end) return;

    const horizontal = end.clientX - origin.clientX;
    const vertical = end.clientY - origin.clientY;
    if (Math.abs(horizontal) < 55 || Math.abs(horizontal) < Math.abs(vertical) * 1.5) return;

    if (move(horizontal < 0 ? 'next' : 'previous')) event.preventDefault();
  }, { passive: false });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    if (move(event.key === 'ArrowRight' ? 'next' : 'previous')) event.preventDefault();
  });
})();
