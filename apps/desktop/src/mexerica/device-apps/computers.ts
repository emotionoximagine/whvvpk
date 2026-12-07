// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { DeviceAppGrant, DeviceAppOffer, ThisMac } from './contract.ts'

export function hasNoAppAccess(grants: DeviceAppGrant[], deviceId: string, botId: string) {
  return !grants.some((grant) => grant.botId === botId && grant.deviceId === deviceId)
}

export function hasAppStatus(offer: DeviceAppOffer, mac: ThisMac) {
  return mac.apps[offer.app] !== undefined
}

export function compatibleLocalApps(offers: DeviceAppOffer[], mac: ThisMac) {
  return offers.filter((offer) => hasAppStatus(offer, mac) && mac.apps[offer.app] !== 'unsupported')
}
