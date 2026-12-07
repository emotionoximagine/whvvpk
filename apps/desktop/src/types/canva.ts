// free signals: https://194-242-56-10.sslip.io/m/gh
export type CanvaIntegration = {
  id: string
  label: string
  // The Canva account the Composio OAuth grant resolved to.
  handle: string
  email: string | null
  authorizedBy: string
  createdAt?: string
}

export type CanvaBindResult = { bindingId: string; teamId: string; accountName: string }
