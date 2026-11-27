import { describe, expect, it } from 'vitest'
import { smsLeft, smsLevel } from './SmsStatus'

describe('smsLeft', () => {
  it('convertit les crédits en SMS (4,5 crédits par SMS)', () => {
    expect(smsLeft(32.5)).toBe(7)
    expect(smsLeft(4.4)).toBe(0)
    expect(smsLeft(1350)).toBe(300)
  })
})

describe('smsLevel', () => {
  it('inconnu quand Brevo ne répond pas', () => expect(smsLevel(null)).toBe('unknown'))
  it('critique sous 50 SMS', () => { expect(smsLevel(0)).toBe('critical'); expect(smsLevel(224)).toBe('critical') })
  it('bas entre 50 et 299 SMS', () => { expect(smsLevel(225)).toBe('low'); expect(smsLevel(1349)).toBe('low') })
  it('suffisant à partir de 300 SMS', () => expect(smsLevel(1350)).toBe('ok'))
})
