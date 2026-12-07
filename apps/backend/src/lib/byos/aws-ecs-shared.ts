// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ECSClient } from '@aws-sdk/client-ecs'

import { assumeRoleAsConnector } from './aws'

export async function ecsClientFor(roleArn: string, region: string): Promise<ECSClient> {
  const temp = await assumeRoleAsConnector(roleArn)

  return new ECSClient({ region, credentials: temp })
}
