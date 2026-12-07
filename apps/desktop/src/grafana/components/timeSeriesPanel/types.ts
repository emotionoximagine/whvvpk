// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { TimeSeriesStyle } from '../../timeSeriesDisplay'

export type Series = {
  id: string
  label: string
  color: string
  points: [number, number | null][]
  style: TimeSeriesStyle
}
