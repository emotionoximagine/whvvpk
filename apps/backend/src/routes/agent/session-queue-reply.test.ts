// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { expect, test } from 'bun:test'

import { queuedReply } from './session-queue-sign-in'

test('a send held for a sign-in tells the desktop who it waits for', () => {
  expect(
    queuedReply('s1', { waiting: 'sign_in', message: 'Waiting for Bryan…', askedName: 'Bryan' }),
  ).toEqual({
    status: 'queued',
    streamId: 's1',
    message: 'Waiting for Bryan…',
    waitingFor: 'Bryan',
  })
  expect(queuedReply('s1', null)).toEqual({ status: 'queued', streamId: 's1' })
})
