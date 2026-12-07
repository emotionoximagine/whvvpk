// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react'

export type ConnectorHeader = {
  title: string
  back?: () => void
  manage?: () => void
  parent?: { title: string; back: () => void }
}
export const ConnectorHeaderContext = createContext<
  ((header: ConnectorHeader | null) => void) | null
>(null)
