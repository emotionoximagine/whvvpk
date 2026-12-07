// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Mexerica (MEP-1574, slice 7): a read that cannot go on; it always ends the check as a skip.
import type { ReadsReason } from './types'

export class ReadsFailure extends Error {
  constructor(readonly reason: ReadsReason) {
    super(reason)
  }
}
