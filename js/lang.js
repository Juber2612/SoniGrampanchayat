const LangManager = {
    currentLang: localStorage.getItem('soni_lang') || 'en',

    init: function () {
        this.renderToggle();
        this.applyLanguage();
    },

    renderToggle: function () {
        const topBar = document.querySelector('.top-bar');
        if (topBar) {
            if (document.getElementById('langToggle')) return;
            const btn = document.createElement('button');
            btn.id = 'langToggle';
            btn.innerText = this.currentLang === 'en' ? 'मराठी' : 'English';
            btn.style.marginLeft = 'auto';
            btn.style.padding = '2px 10px';
            btn.style.cursor = 'pointer';
            btn.style.fontWeight = 'bold';
            btn.style.background = 'white';
            btn.style.border = 'none';
            btn.style.borderRadius = '4px';
            btn.style.color = 'var(--primary-color)';

            btn.onclick = () => this.toggle();
            topBar.appendChild(btn);
        }
    },

    toggle: function () {
        this.currentLang = this.currentLang === 'en' ? 'mr' : 'en';
        localStorage.setItem('soni_lang', this.currentLang);
        location.reload();
    },

    applyLanguage: function () {
        // Translation for Static Attributes (data-mr)
        const elements = document.querySelectorAll('[data-mr]');
        elements.forEach(el => {
            // On first run, save the English text to data-en so we can swap back
            if (!el.getAttribute('data-en')) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.setAttribute('data-en', el.placeholder);
                } else {
                    el.setAttribute('data-en', el.innerText);
                }
            }

            const targetText = el.getAttribute(`data-${this.currentLang}`);
            if (targetText) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = targetText;
                } else {
                    el.innerText = targetText;
                }
            }
        });
    },

    /**
     * Helper for Dynamic Data Objects.
     * Use this when you have an object like { title: "...", title_mr: "..." }
     * usage: LangManager.translate(item, 'title') 
     */
    translate: function (obj, field) {
        if (!obj) return "";
        // If string context (legacy), return as is
        if (typeof obj === 'string') return obj;

        if (this.currentLang === 'mr') {
            return obj[field + '_mr'] || obj[field];
        }
        return obj[field]; // Default to english field
    }
};

document.addEventListener('DOMContentLoaded', () => {
    LangManager.init();
});
