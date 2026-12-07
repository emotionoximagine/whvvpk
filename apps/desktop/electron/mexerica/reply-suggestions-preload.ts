// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { ReplySuggestionsWindowApi } from '../../shared/mexerica/reply-suggestions'

export const replySuggestionsPreloadApi: ReplySuggestionsWindowApi = {
  mexericaReplySwitch: (teamId) => ipcRenderer.invoke('mexerica:replySwitch', teamId),
  mexericaSetReplySwitch: (enabled) => ipcRenderer.invoke('mexerica:setReplySwitch', enabled),
  mexericaReplySuggestions: (channelId, messageId) =>
    ipcRenderer.invoke('mexerica:replySuggestions', channelId, messageId),
}
