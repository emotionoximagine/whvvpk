// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// No imports: the API schemas read this list without loading the database.
export const PERSONAL_CREDENTIAL_PROVIDERS = [
  'github',
  'linear',
  'gmail',
  'google-drive',
  'google-calendar',
  'outlook',
  'outlook-calendar',
  'onedrive',
  'microsoft-teams',
] as const

export type PersonalCredentialProvider = (typeof PERSONAL_CREDENTIAL_PROVIDERS)[number]
