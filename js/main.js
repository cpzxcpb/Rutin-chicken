(function() {
    'use strict';

    // --- Theme toggle ---

    var html = document.documentElement;
    var toggle = document.getElementById('theme-toggle');

    if (toggle) {
        var updateIcon = function(theme) {
            toggle.textContent = theme === 'dark' ? '🌙' : '☀️';
        };

        var setTheme = function(theme) {
            html.dataset.theme = theme;
            localStorage.setItem('theme', theme);
            updateIcon(theme);
        };

        toggle.addEventListener('click', function() {
            setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
        });

        // respect system preference as default
        if (!localStorage.getItem('theme')) {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                html.dataset.theme = 'dark';
            }
        }
        updateIcon(html.dataset.theme);
    }

    // --- Reading time ---

    var readingTimeEl = document.querySelector('.reading-time');
    if (readingTimeEl) {
        var article = document.querySelector('article');
        if (article) {
            var text = article.textContent || '';
            var charCount = text.replace(/\s+/g, '').length;
            var minutes = Math.max(1, Math.floor(charCount / 400));
            readingTimeEl.textContent = '阅读时间约 ' + minutes + ' 分钟';
        }
    }

    // --- Footer year ---

    var yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
})();
