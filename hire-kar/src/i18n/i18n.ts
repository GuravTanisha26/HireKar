import i18next from "i18next"
import { en, hi, kn, ml, mr, pj, tl } from "./translation"
import { initReactI18next } from "react-i18next"


const resources = {
  en: {
    translation : en,
  },
  hi: {
    translation : hi,
  },
  mr: {
    translation : mr,
  },
  kn: {
    translation : kn,
  },
  tl: {
    translation : tl,
  },
  ml: {
    translation : ml,
  },
  pj: {
    translation : pj,
  }, 
}


i18next.use(initReactI18next).init({
  debug: true,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  resources,
})

export default i18next