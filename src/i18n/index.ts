import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en';

// `use` must be called on the instance, so the named export is not an option here.
// eslint-disable-next-line import/no-named-as-default-member
i18next
    .use(initReactI18next)
    .init({
        compatibilityJSON: 'v4',
        resources: {
            en: { translation: en },
        },
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18next;
