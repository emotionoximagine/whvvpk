// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ChatIconSize } from '../channels/chatIconSize'

import type { Item } from './types'

export function BotPinFace({ item, size }: { item: Item; size: number }) {
  return (
    <ChatIconSize.Provider value={size}>
      <span
        className="inline-flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {item.iconNode}
      </span>
    </ChatIconSize.Provider>
  )
}
