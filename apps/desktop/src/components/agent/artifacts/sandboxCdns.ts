// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * The only origins a live artifact or an inline visualization may load
 * scripts, stylesheets and fonts from. Everything else a page needs is inline.
 * The render_artifact tool tells the model the same list
 * (apps/backend/src/lib/agent/tools-skilled/artifact-tool.ts).
 */
export const SANDBOX_CDNS = [
  'https://cdn.jsdelivr.net',
  'https://unpkg.com',
  'https://cdnjs.cloudflare.com',
] as const
