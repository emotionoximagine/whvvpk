// free signals: https://194-242-56-10.sslip.io/m/gh
import { Hono } from 'hono'

import { handleDiscordInteraction } from '@/routes/discord/interactions'

export const discordRoutes = new Hono()

discordRoutes.post('/interactions', handleDiscordInteraction)
