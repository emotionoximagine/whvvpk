// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const VOICE_PROVIDERS = ['openai', 'google', 'xai', 'elevenlabs', 'meta'] as const
export type VoiceProvider = (typeof VOICE_PROVIDERS)[number]
export type SpeechChoice = { model: string | null; voice: string }
