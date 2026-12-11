/**
 * tg-FeedbackOS: with EMAIL_LANG=de every email is written in German, ahead of
 * the reader's chosen and detected language and the main language.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { emailLocaleOf } from '../email-locale'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('emailLocaleOf with EMAIL_LANG', () => {
  it('follows the reader without EMAIL_LANG', () => {
    vi.stubEnv('EMAIL_LANG', '')
    expect(emailLocaleOf({ chosen: 'fr', detected: 'en', mainLanguage: 'de' })).toBe('fr')
    expect(emailLocaleOf({})).toBe('en')
  })

  it('writes German for every reader with EMAIL_LANG=de', () => {
    vi.stubEnv('EMAIL_LANG', 'de')
    expect(emailLocaleOf({ chosen: 'fr', detected: 'en', mainLanguage: 'en' })).toBe('de')
    expect(emailLocaleOf({})).toBe('de')
  })

  it('ignores any other EMAIL_LANG value', () => {
    vi.stubEnv('EMAIL_LANG', 'en')
    expect(emailLocaleOf({ detected: 'nl' })).toBe('nl')
  })
})
