// free signals: https://194-242-56-10.sslip.io/m/gh
export function followsExistingChat(args: {
  explicitResume: boolean
  attempted: boolean
  resumeFrom: number
  rejectedBeforeAdmission: boolean
}): boolean {
  return (
    args.explicitResume ||
    (!args.rejectedBeforeAdmission && (args.attempted || args.resumeFrom > 0))
  )
}
