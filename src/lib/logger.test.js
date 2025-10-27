import { describe, it, expect, vi } from 'vitest'
import { logger } from './logger.js'

describe('logger', () => {
  it('logs info without throwing', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => {})
    expect(() => logger.info('Test', 'message', { a: 1 })).not.toThrow()
    spy.mockRestore()
  })

  it('logs error with metadata', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    logger.error('Test', 'boom', { code: 500 })
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })
})