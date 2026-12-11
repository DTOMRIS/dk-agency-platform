/** Keep keyboard traversal inside a modal; native dialogs otherwise allow Tab into browser chrome. */
export function keepDialogFocus(event: {
  key: string;
  shiftKey: boolean;
  currentTarget: HTMLDialogElement;
  preventDefault(): void;
}) {
  if (event.key !== 'Tab') return;
  const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
    'button:not([disabled]), a[href], select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
  )].filter(element => element.getClientRects().length > 0 && element.tabIndex >= 0);
  const first = controls[0];
  const last = controls.at(-1);
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault(); last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault(); first.focus();
  }
}
