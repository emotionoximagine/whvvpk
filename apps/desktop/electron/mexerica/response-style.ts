// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { responseStylePath } from '../../shared/mexerica/response-style.ts'
import { call } from '../atlas/client.ts'

import type { ResponseStyle, ResponseStylePatch } from '../../shared/mexerica/response-style.ts'

export const responseStyleChannels = {
  'mexerica:saveResponseStyle': (_event: unknown, teamId: string, patch: ResponseStylePatch) =>
    call<ResponseStyle>('PATCH', responseStylePath(teamId), patch, { retry: false }),
}
