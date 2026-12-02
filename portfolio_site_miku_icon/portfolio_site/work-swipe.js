(() => {
  const work = document.querySelector('[data-work-next]');
  let start = null;

  if (location.hash === '#work-next') work.classList.add('work-enter-next');
  if (location.hash === '#work-previous') work.classList.add('work-enter-previous');

  function move(direction) {
    const event = new CustomEvent('work-navigate', { cancelable: true, detail: direction });
    if (!work.dispatchEvent(event)) return;

    const page = direction === 'next' ? work.dataset.workNext : work.dataset.workPrevious;
    location.assign(`${page}#work-${direction}`);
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

    event.preventDefault();
    move(horizontal < 0 ? 'next' : 'previous');
  }, { passive: false });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    move(event.key === 'ArrowRight' ? 'next' : 'previous');
  });
})();
