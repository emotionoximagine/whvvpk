// free signals: https://194-242-56-10.sslip.io/m/gh
import { useViewport } from '@xyflow/react'

/** Keeps a header readable at any zoom: it is drawn at screen size, not canvas size. */
export function useScreenScale() {
  const { zoom } = useViewport()

  return 1 / zoom
}
