// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type TextStreamBuffer = {
  text: string
  /** Characters received since the last typing tick. */
  received: number
  timer: number | null
  onDrained?: () => void
}

export function registerTextDrainCompletion(
  entry: TextStreamBuffer | undefined,
  onDrained: () => void,
): boolean {
  if (!entry?.text) return false
  entry.onDrained ??= onDrained

  return true
}
