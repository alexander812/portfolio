const triggers = document.querySelectorAll<HTMLButtonElement>('[data-open-chat]');
const dialog = document.querySelector<HTMLDialogElement>('#chatDialog');
const close = document.querySelector<HTMLButtonElement>('#chatClose');
const frame = document.querySelector<HTMLIFrameElement>('#chatFrame');
const status = document.querySelector<HTMLElement>('#chatStatus');
const separate = document.querySelector<HTMLAnchorElement>('#chatSeparate');

if (triggers.length && dialog?.dataset.url && close && frame && status && separate) {
  const url = new URL(dialog.dataset.url);
  let timeout: number | undefined;
  let failed = false;
  let lastTrigger: HTMLButtonElement | undefined;

  const open = (trigger: HTMLButtonElement) => {
    if (dialog.open) return;
    lastTrigger = trigger;
    dialog.showModal();
    if (frame.hasAttribute('src') && !failed) return;

    failed = false;
    separate.hidden = true;
    status.textContent = dialog.dataset.loading ?? '';
    frame.src = url.href;
    timeout = window.setTimeout(() => {
      failed = true;
      status.textContent = dialog.dataset.unavailable ?? '';
      separate.hidden = false;
    }, 12_000);
  };
  triggers.forEach((trigger) => trigger.addEventListener('click', () => open(trigger)));

  window.addEventListener('message', (event) => {
    if (event.origin !== url.origin || event.source !== frame.contentWindow) return;
    if (event.data === 'portfolio-chat:ready') {
      window.clearTimeout(timeout);
      failed = false;
      dialog.dataset.ready = '';
    }
    if (event.data === 'portfolio-chat:close' && dialog.open) dialog.close();
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => lastTrigger?.focus({ preventScroll: true }));
}

export {};
