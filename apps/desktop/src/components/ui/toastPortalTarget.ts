// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react'

// Keep dismissible toasts inside the lightbox's modal focus boundary.
export const ToastPortalTarget = createContext<((target: HTMLElement | null) => void) | undefined>(
  undefined,
)
