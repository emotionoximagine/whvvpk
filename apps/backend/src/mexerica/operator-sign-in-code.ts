// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { issueEmailOtpCode } from '@/lib/email-otp'

import { assertEmailNotDisposable } from './disposable-email'

/** The code `mexerica-admin` hands over: never for a temporary address. */
export async function issueOperatorSignInCode(
  email: string,
  issue: (email: string) => Promise<string> = issueEmailOtpCode,
): Promise<string> {
  assertEmailNotDisposable(email)

  return issue(email)
}
