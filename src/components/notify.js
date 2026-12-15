export const showToastEvent = 'portfolio:toast';

export function notify(message) {
  window.dispatchEvent(new CustomEvent(showToastEvent, { detail: message }));
}
