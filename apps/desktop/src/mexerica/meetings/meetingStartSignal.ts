// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const listeners = new Set<() => void>()

/** Runs before a meeting recording asks for the microphone, so nothing else keeps capturing. */
export function onMeetingStarting(listener: () => void): () => void {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

export function announceMeetingStarting(): void {
  for (const listener of listeners) listener()
}
