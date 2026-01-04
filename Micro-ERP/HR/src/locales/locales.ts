import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './lang/en.json'
import fa from './lang/fa.json'
import appConfig from '@/configs/app.config'

const resources = {
    fa: {
        translation: fa,
    },
    en: {
        translation: en,
    },
}

i18n.use(initReactI18next).init({
    resources,
    fallbackLng: appConfig.locale,
    lng: appConfig.locale,
    interpolation: {
        escapeValue: false,
    },
})

export const dateLocales: {
    [key: string]: () => Promise<ILocale>
} = {
    fa: () => import('dayjs/locale/fa'),
    en: () => import('dayjs/locale/en'),
}

export default i18n
