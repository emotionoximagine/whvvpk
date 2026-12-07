// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { expect, spyOn, test } from 'bun:test'

import { config } from '@/config'
import { sealers } from '@/lib/byos/secrets'

import { openAIAsyncAvailable } from './routes'

test('availability requires the flag, Redis and the existing sealer', () => {
  const enabled = config.mexericaOpenAIAsync.enabled
  const redis = config.redis.enabled
  const sealer = spyOn(sealers.linode, 'available')

  try {
    config.mexericaOpenAIAsync.enabled = true
    config.redis.enabled = true
    sealer.mockReturnValue(true)
    expect(openAIAsyncAvailable()).toBe(true)
    config.mexericaOpenAIAsync.enabled = false
    expect(openAIAsyncAvailable()).toBe(false)
    config.mexericaOpenAIAsync.enabled = true
    config.redis.enabled = false
    expect(openAIAsyncAvailable()).toBe(false)
    config.redis.enabled = true
    sealer.mockReturnValue(false)
    expect(openAIAsyncAvailable()).toBe(false)
  } finally {
    config.mexericaOpenAIAsync.enabled = enabled
    config.redis.enabled = redis
    sealer.mockRestore()
  }
})
