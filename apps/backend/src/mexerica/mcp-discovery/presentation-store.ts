// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { db } from '@/lib/db'

import { createPresentationProofs } from './presentation'

import type { DiscoveryAudience, PresentationRecord } from './presentation'

export const DISCOVERY_PRESENTATIONS = 'mexerica_mcp_discovery_presentations'

const presentations = () =>
  db().collection<PresentationRecord>('mexerica_mcp_discovery_presentations')

export async function catalogPresentationStore(
  chatV1Enabled: (audience: DiscoveryAudience) => Promise<boolean>,
) {
  const store = presentations()

  await store.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })

  return createPresentationProofs(store, { chatV1Enabled })
}

export const eraseDiscoveryPresentationsForTeam = (teamId: string) =>
  presentations().deleteMany({ teamId })

export const eraseDiscoveryPresentationsForAccount = (userId: string) =>
  presentations().deleteMany({ userId })
