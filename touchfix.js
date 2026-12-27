/* MLK Character Studio 0.2.2 · Safari/Touch-Fix, 27.12.2026 */
(() => {
  'use strict';
  const shell = document.getElementById('shell');
  const focusButton = document.getElementById('focus');
  if (!shell || !focusButton) return;
  let editingTouch = false;
  shell.style.touchAction = 'none';
  shell.style.webkitUserSelect = 'none';
  shell.style.userSelect = 'none';
  for (const canvas of shell.querySelectorAll('canvas')) canvas.style.touchAction = 'none';
  for (const node of [document.documentElement, document.body]) node.style.overscrollBehavior = 'none';
  shell.addEventListener('touchstart', event => {
    if (event.touches.length) editingTouch = true;
  }, { passive: true });
  document.addEventListener('touchmove', event => {
    if (editingTouch && event.cancelable) event.preventDefault();
  }, { passive: false, capture: true });
  function releaseTouch(event) {
    if (!event.touches.length) editingTouch = false;
  }
  document.addEventListener('touchend', releaseTouch, { passive: true, capture: true });
  document.addEventListener('touchcancel', releaseTouch, { passive: true, capture: true });
  shell.addEventListener('gesturestart', event => { if (event.cancelable) event.preventDefault(); }, { passive: false });
  shell.addEventListener('gesturechange', event => { if (event.cancelable) event.preventDefault(); }, { passive: false });
  shell.addEventListener('contextmenu', event => event.preventDefault());
  shell.addEventListener('dragstart', event => event.preventDefault());
  shell.addEventListener('wheel', event => { if (event.cancelable) event.preventDefault(); }, { passive: false });
  let savedScroll = 0;
  focusButton.addEventListener('click', () => {
    if (document.body.classList.contains('focus-mode')) {
      savedScroll = window.scrollY;
      Object.assign(document.body.style, {
        position: 'fixed', top: String(-savedScroll)+'px',
        left: '0', right: '0', width: '100%', overflow: 'hidden'
      });
      document.documentElement.style.overflow = 'hidden';
    } else {
      for (const key of ['position','top','left','right','width','overflow']) document.body.style.removeProperty(key);
      document.documentElement.style.removeProperty('overflow');
      window.scrollTo(0, savedScroll);
    }
  });
})();