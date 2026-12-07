// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { publicProtocol } from '../../../backend/src/mexerica/app-link.ts'

/** The app's own link for one callback host, or null for any other link. */
export function appCallbackUrl(rawUrl: string, host: string): URL | null {
  const url = URL.parse(rawUrl)

  return url?.protocol === publicProtocol && url.hostname === host ? url : null
}
