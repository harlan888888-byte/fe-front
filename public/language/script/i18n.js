// 将updatePage函数暴露到全局作用域
window.updatePage = function () {
    // 翻译文本内容 - 只修改文本内容，保留元素属性和结构
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        // 只修改文本节点，保留元素的所有属性和结构
        if (el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
            el.childNodes[0].textContent = i18next.t(key);
        } else {
            // 如果有复杂结构，只修改第一个文本节点
            let textNode = Array.from(el.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
            if (textNode) {
                textNode.textContent = i18next.t(key);
            } else {
                // 如果没有文本节点，直接设置textContent
                el.textContent = i18next.t(key);
            }
        }
    });

    // 翻译 title 属性
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.dataset.i18nTitle;
        el.setAttribute('title', i18next.t(key));
    });

    // 翻译 placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        el.setAttribute('placeholder', i18next.t(key));
    });

    // 更新网页语言标签
    document.documentElement.lang = i18next.language;
};

document.addEventListener('DOMContentLoaded', function () {
    i18next
        .use(i18nextHttpBackend)
        .use(i18nextBrowserLanguageDetector)
        .init({
            fallbackLng: 'zh-CN',
            debug: true, // 开启调试模式查看问题
            interpolation: { escapeValue: false },
            backend: {
                loadPath: './language/grouping/{{lng}}/translation.json'
            }
        }, function (err, t) {
            if (err) {
                console.error('i18next初始化失败:', err);
            } else {
                console.log('i18next初始化成功，当前语言:', i18next.language);
                window.updatePage();
            }
        });

    // 更新页面所有翻译：文本 + title + placeholder
    function updatePage() {
        // 翻译文本内容 - 直接替换innerHTML
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            el.innerHTML = i18next.t(key);
        });

        // 翻译 title 属性
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.dataset.i18nTitle;
            el.setAttribute('title', i18next.t(key));
        });

        // 翻译 placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            el.setAttribute('placeholder', i18next.t(key));
        });

        // 更新网页语言标签
        document.documentElement.lang = i18next.language;
    }
});