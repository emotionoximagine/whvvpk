// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { createContext, useContext } from 'react'

/** Provides the active conversation's composer draft key to inline cards (e.g. plans). */
export const CitationDraftKeyContext = createContext<string | undefined>(undefined)

export function useCitationDraftKey(): string | undefined {
  return useContext(CitationDraftKeyContext)
}
