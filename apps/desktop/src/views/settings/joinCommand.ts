// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { privateJoinCommand } from '../../../../backend/src/mexerica/join-command.ts'

export type BoxJoin = {
  token: string
  expiresAt: string
  apiUrl: string | null
  cliInstallUrl?: string
}

/** The command that makes a machine one of your computers, run on the machine itself. */
export function joinCommand(join: BoxJoin): string {
  return privateJoinCommand(join.token, join.apiUrl)
}
