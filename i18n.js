// 国际化脚本
(function() {
    function getCurrentLanguage() {
        const urlParams = new URLSearchParams(window.location.search);

        // zh-Hans: privacy.html（无 lang 参数）固定为简体中文
        if (!urlParams.has('lang')) {
            return 'zh-CN';
        }

        const langFromUrl = normalizeLocale(urlParams.get('lang'));
        if (langFromUrl && translations[langFromUrl]) {
            return langFromUrl;
        }

        // 无法识别的 lang 参数回退到英文
        return 'en';
    }

    function populateLangSelector() {
        const langSelector = document.getElementById('langSelector');
        if (!langSelector || langSelector.dataset.populated === 'true') {
            return;
        }

        langSelector.innerHTML = LANGUAGE_OPTIONS
            .filter(function(option) {
                return translations[option.code];
            })
            .map(function(option) {
                return '<option value="' + option.code + '">' + option.label + '</option>';
            })
            .join('');
        langSelector.dataset.populated = 'true';
    }

    function setLanguage(lang) {
        if (!translations[lang]) return;
        localStorage.setItem('preferredLanguage', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = RTL_LANGUAGES.indexOf(lang) !== -1 ? 'rtl' : 'ltr';
        applyTranslations(lang);
    }

    function applyTranslations(lang) {
        const page = document.body.dataset.page;
        const t = translations[lang][page];
        if (!t) return;

        document.title = t.title;

        document.querySelectorAll('[data-i18n]').forEach(function(el) {
            const key = el.dataset.i18n;
            if (t[key] !== undefined) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = t[key];
                } else if (el.hasAttribute('data-i18n-html')) {
                    el.innerHTML = t[key];
                    el.querySelectorAll('a[href*=".html"]').forEach(function(link) {
                        updateLinkLanguage(link, lang);
                    });
                } else {
                    el.textContent = t[key];
                }
            }
        });

        document.querySelectorAll('a[href*="privacy.html"], a[href*="index.html"]').forEach(function(link) {
            updateLinkLanguage(link, lang);
        });

        const langSelector = document.getElementById('langSelector');
        if (langSelector) {
            langSelector.value = lang;
        }
    }

    function updateLinkLanguage(link, lang) {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('mailto:')) {
            return;
        }

        const url = new URL(href, window.location.href);
        if (lang === 'zh-CN') {
            url.searchParams.delete('lang');
        } else {
            url.searchParams.set('lang', lang);
        }

        const nextHref = url.pathname.split('/').pop() + url.search;
        link.setAttribute('href', nextHref);
    }

    function switchLanguage(lang) {
        setLanguage(lang);
        const url = new URL(window.location);
        if (lang === 'zh-CN') {
            url.searchParams.delete('lang');
        } else {
            url.searchParams.set('lang', lang);
        }
        window.history.replaceState({}, '', url);
    }

    function init() {
        populateLangSelector();
        const currentLang = getCurrentLanguage();
        setLanguage(currentLang);

        const langSelector = document.getElementById('langSelector');
        if (langSelector) {
            langSelector.addEventListener('change', function() {
                switchLanguage(this.value);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.i18n = {
        switchLanguage: switchLanguage,
        getCurrentLanguage: getCurrentLanguage,
        normalizeLocale: normalizeLocale
    };
})();
