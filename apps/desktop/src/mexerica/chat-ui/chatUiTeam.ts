// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react'

/** The team of the conversation on screen, for blocks that ask the server (link previews, maps). */
export const ChatUiTeamContext = createContext<string | undefined>(undefined)
