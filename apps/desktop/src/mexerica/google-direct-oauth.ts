// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { TeamGoogleClient } from '../types/team'

export function canConfigureDirectGoogle(client: TeamGoogleClient | null | undefined): boolean {
  return client?.directOAuth === true
}

export function canConnectGoogle(client: TeamGoogleClient | null | undefined): boolean {
  return !client || client.composio || Boolean(canConfigureDirectGoogle(client) && client.clientId)
}

export function canOpenGoogleAuthorization(url: string, client: TeamGoogleClient | null): boolean {
  return new URL(url).hostname !== 'accounts.google.com' || canConfigureDirectGoogle(client)
}
