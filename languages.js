// 支持的语言列表与 URL / 系统语言代码映射
const LANGUAGE_OPTIONS = [
    { code: 'ar', label: 'العربية' },
    { code: 'zh-CN', label: '简体中文' },
    { code: 'zh-HK', label: '繁體中文' },
    { code: 'da', label: 'Dansk' },
    { code: 'de', label: 'Deutsch' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'fi', label: 'Suomi' },
    { code: 'fr', label: 'Français' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'id', label: 'Bahasa Indonesia' },
    { code: 'it', label: 'Italiano' },
    { code: 'ja', label: '日本語' },
    { code: 'ko', label: '한국어' },
    { code: 'ms', label: 'Bahasa Melayu' },
    { code: 'nb', label: 'Norsk' },
    { code: 'nl', label: 'Nederlands' },
    { code: 'pl', label: 'Polski' },
    { code: 'pt-BR', label: 'Português (Brasil)' },
    { code: 'ru', label: 'Русский' },
    { code: 'sv', label: 'Svenska' },
    { code: 'th', label: 'ไทย' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'uk', label: 'Українська' },
    { code: 'vi', label: 'Tiếng Việt' }
];

// URL / 系统语言代码 -> 站内语言代码
const LOCALE_ALIASES = {
    'ar': 'ar',
    'ar-SA': 'ar',
    'da': 'da',
    'de': 'de',
    'de-DE': 'de',
    'en': 'en',
    'en-US': 'en',
    'es': 'es',
    'es-ES': 'es',
    'fi': 'fi',
    'fr': 'fr',
    'fr-FR': 'fr',
    'hi': 'hi',
    'id': 'id',
    'it': 'it',
    'ja': 'ja',
    'ko': 'ko',
    'ms': 'ms',
    'nb': 'nb',
    'no': 'nb',
    'nl': 'nl',
    'nl-NL': 'nl',
    'pl': 'pl',
    'pt': 'pt-BR',
    'pt-BR': 'pt-BR',
    'ru': 'ru',
    'sv': 'sv',
    'th': 'th',
    'tr': 'tr',
    'uk': 'uk',
    'vi': 'vi',
    'zh': 'zh-CN',
    'zh-CN': 'zh-CN',
    'zh-Hans': 'zh-CN',
    'zh-HK': 'zh-HK',
    'zh-Hant': 'zh-HK',
    'zh-TW': 'zh-HK'
};

const RTL_LANGUAGES = ['ar'];

function normalizeLocale(lang) {
    if (!lang) {
        return null;
    }

    const normalized = lang.trim();
    if (LOCALE_ALIASES[normalized]) {
        return LOCALE_ALIASES[normalized];
    }

    const base = normalized.split('-')[0];
    if (LOCALE_ALIASES[base]) {
        return LOCALE_ALIASES[base];
    }

    if (translations[normalized]) {
        return normalized;
    }

    if (translations[base]) {
        return base;
    }

    return null;
}
