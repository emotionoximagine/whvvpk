// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CONSENT_PATH } from './contract'
import { findExternalClient, findRequest } from './store'

import type { Asker } from './pages'

export async function askerOf(handle: string): Promise<Asker | null> {
  const request = handle ? await findRequest(handle) : null
  const client = request && (await findExternalClient(request.clientId))

  return client ? { handle, name: client.name, redirectUri: request.redirectUri } : null
}

/** The app waiting behind a return path, when that path is an app's request. */
export function askerBehind(next = ''): Promise<Asker | null> {
  const { pathname, searchParams } = new URL(next, 'http://local')

  return askerOf(pathname === CONSENT_PATH ? (searchParams.get('request') ?? '') : '')
}
