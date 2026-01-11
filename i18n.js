// 国际化脚本
(function() {
    // 获取当前语言，优先从localStorage，其次从URL参数，最后从浏览器语言
    function getCurrentLanguage() {
        const urlParams = new URLSearchParams(window.location.search);
        const langFromUrl = urlParams.get('lang');
        if (langFromUrl && translations[langFromUrl]) {
            return langFromUrl;
        }
        
        const langFromStorage = localStorage.getItem('preferredLanguage');
        if (langFromStorage && translations[langFromStorage]) {
            return langFromStorage;
        }
        
        // 检测浏览器语言
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('zh-TW') || browserLang.startsWith('zh-HK')) {
            return 'zh-HK';
        } else if (browserLang.startsWith('zh')) {
            return 'zh-CN';
        } else if (browserLang.startsWith('en')) {
            return 'en';
        }
        
        return 'zh-CN'; // 默认简体中文
    }

    // 设置语言
    function setLanguage(lang) {
        if (!translations[lang]) return;
        localStorage.setItem('preferredLanguage', lang);
        document.documentElement.lang = lang;
        applyTranslations(lang);
    }

    // 应用翻译
    function applyTranslations(lang) {
        const page = document.body.dataset.page;
        const t = translations[lang][page];
        if (!t) return;

        // 更新标题
        document.title = t.title;

        // 更新所有带有data-i18n属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (t[key] !== undefined) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = t[key];
                } else if (el.hasAttribute('data-i18n-html')) {
                    el.innerHTML = t[key];
                    // 更新翻译文本中的内部链接，添加语言参数
                    el.querySelectorAll('a[href*=".html"]').forEach(link => {
                        const href = link.getAttribute('href');
                        if (href && (href.includes('privacy.html') || href.includes('index.html'))) {
                            // 处理相对路径，添加语言参数
                            const separator = href.includes('?') ? '&' : '?';
                            link.href = href + separator + 'lang=' + lang;
                        }
                    });
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // 更新页面中其他内部链接，添加语言参数
        document.querySelectorAll('a[href*="privacy.html"], a[href*="index.html"]').forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.includes('lang=') && !href.startsWith('mailto:')) {
                // 处理相对路径，添加语言参数
                const separator = href.includes('?') ? '&' : '?';
                link.href = href + separator + 'lang=' + lang;
            }
        });

        // 更新语言选择器的选中状态
        const langSelector = document.getElementById('langSelector');
        if (langSelector) {
            langSelector.value = lang;
        }
    }

    // 切换语言
    function switchLanguage(lang) {
        setLanguage(lang);
        // 更新URL但不刷新页面
        const url = new URL(window.location);
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url);
    }

    // 初始化
    function init() {
        const currentLang = getCurrentLanguage();
        setLanguage(currentLang);

        // 绑定语言选择器事件
        const langSelector = document.getElementById('langSelector');
        if (langSelector) {
            langSelector.addEventListener('change', function() {
                switchLanguage(this.value);
            });
        }
    }

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // 暴露到全局
    window.i18n = {
        switchLanguage: switchLanguage,
        getCurrentLanguage: getCurrentLanguage
    };
})();

