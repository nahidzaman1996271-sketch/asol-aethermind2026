import { createContext, useContext, useEffect, useState } from 'react'

const LangContext = createContext({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('fosholi-lang') || 'en')

  useEffect(() => {
    localStorage.setItem('fosholi-lang', lang)
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

/** Returns t(en, bn): picks the string for the active language. */
export function useT() {
  const { lang } = useContext(LangContext)
  return (en, bn) => (lang === 'bn' && bn ? bn : en)
}

export function useLang() {
  return useContext(LangContext)
}

/** Pick a field from a bilingual object like { en: '...', bn: '...' }. */
export function usePick() {
  const { lang } = useContext(LangContext)
  return (obj) => (obj == null ? '' : typeof obj === 'string' ? obj : obj[lang] || obj.en)
}
