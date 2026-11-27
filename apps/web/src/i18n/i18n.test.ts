import { describe, expect, it } from 'vitest'
import { translate } from './index'

describe('pluriel', () => {
  it('utilise le singulier pour 0 et 1, le pluriel au-delà', () => {
    expect(translate('toModerate', { n: 1 })).toBe('1 contenu à modérer')
    expect(translate('toModerate', { n: 0 })).toBe('0 contenu à modérer')
    expect(translate('toModerate', { n: 3 })).toBe('3 contenus à modérer')
  })
  it('accorde « 1re » pour le premier rang', () => {
    expect(translate('nRang', { rank: 1, total: 4, score: 48, count: 1 })).toBe('Tu es 1re sur 4 avec 48 points.')
    expect(translate('nRang', { rank: 2, total: 4, score: 40, count: 2 })).toBe('Tu es 2e sur 4 avec 40 points.')
  })
})

describe('i18n', () => {
  it('remplace les variables', () => {
    expect(translate('codeSent', { phone: '06' })).toBe('Code envoyé au 06')
  })
  it('retombe sur la clé si elle est inconnue', () => {
    expect(translate('nope')).toBe('nope')
  })
})
