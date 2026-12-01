const dialog = document.querySelector<HTMLDialogElement>('#contactDialog');

if (dialog) {
  let lastTrigger: HTMLElement | null = null;

  document.querySelectorAll<HTMLElement>('[data-open-contact]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lastTrigger = trigger;
      dialog.showModal();
      dialog.querySelector<HTMLAnchorElement>('#contactTelegram')?.focus({ preventScroll: true });
    });
  });

  document.querySelector('#contactClose')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
  });
  dialog.addEventListener('wheel', (event) => event.stopPropagation(), { passive: true });
  for (const type of ['touchstart', 'touchmove', 'touchend'] as const) {
    dialog.addEventListener(type, (event) => event.stopPropagation(), { passive: true });
  }
  dialog.addEventListener('close', () => lastTrigger?.focus({ preventScroll: true }));
}
