// free signals: https://194-242-56-10.sslip.io/m/gh
/** The placeholders of pasted images still being read; they have no text of their own. */
export function pendingImageMarkers(el: HTMLElement | null): HTMLElement[] {
  return el ? Array.from(el.querySelectorAll<HTMLElement>('[data-pending-image]')) : []
}
