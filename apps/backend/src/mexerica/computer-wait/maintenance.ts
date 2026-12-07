// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { lstatSync } from 'node:fs'

export function newComputerWaitsAllowed(path = '/run/mexerica-computer-wait-open'): boolean {
  try {
    const marker = lstatSync(path)

    return marker.isDirectory() && marker.uid === 0 && (marker.mode & 0o022) === 0
  } catch {
    return false
  }
}
