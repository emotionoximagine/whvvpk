// free signals: https://194-242-56-10.sslip.io/m/gh
import { MongoClient } from 'mongodb'

import type { MongoNetworkOptions } from '@/lib/database-network'
import type { MongoClientOptions } from 'mongodb'

export type { MongoNetworkOptions } from '@/lib/database-network'

export function databaseMongoClient(
  connectionUri: string,
  options: MongoClientOptions,
  network: MongoNetworkOptions = {},
): MongoClient {
  return new MongoClient(connectionUri, { ...options, ...network })
}
