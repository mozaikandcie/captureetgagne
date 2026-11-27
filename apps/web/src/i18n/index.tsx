import { createContext, useContext, type ReactNode } from 'react'
import fr from './fr.json'

/** Textes de l'interface, en français uniquement (les traductions créoles ont été retirées). */
const messages: Record<string, string> = fr

/** Cherche une clé. Si `count` vaut 0 ou 1 et que `<clé>_one` existe, c'est cette variante (singulier) qui sert. */
function lookup(key: string, count: number | undefined): string | undefined {
  if (count !== undefined && count < 2 && messages[`${key}_one`] !== undefined) return messages[`${key}_one`]
  return messages[key]
}

/**
 * Renvoie le texte d'une clé, ou la clé elle-même si elle est inconnue. `{var}` est remplacé.
 * Le nombre qui commande le singulier/pluriel est `vars.count`, à défaut `vars.n`.
 */
export function translate(key: string, vars?: Record<string, string | number>): string {
  const raw = vars?.count ?? vars?.n
  const count = raw === undefined ? undefined : Number(raw)
  const text = lookup(key, count) ?? key
  return vars ? text.replace(/\{(\w+)\}/g, (_, v) => String(vars[v] ?? `{${v}}`)) : text
}

interface I18nValue {
  t: (key: string, vars?: Record<string, string | number>) => string
}

const value: I18nValue = { t: translate }
const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n doit être utilisé dans <I18nProvider>')
  return ctx
}
