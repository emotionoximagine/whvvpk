// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import identity from './identity.json' with { type: 'json' }

export const publicScheme = identity.publicScheme
export const publicProtocol = `${publicScheme}:`

export function appLink(host: string): string {
  return `${publicProtocol}//${host}`
}

export function isPublicAppLink(url: string): boolean {
  return URL.parse(url)?.protocol === publicProtocol
}
