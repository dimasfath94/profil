const themeToggle = document.getElementById('theme-toggle');
const themeKey = 'portfolio-theme';
const chatbotFrame = document.querySelector('.df-btn-content');

function syncChatTheme(theme) {
    const frameDocument = chatbotFrame && chatbotFrame.contentDocument;
    if (frameDocument && frameDocument.documentElement) {
        frameDocument.documentElement.dataset.theme = theme;
    }
}

function getSavedTheme() {
    try {
        const theme = window.localStorage.getItem(themeKey);
        return theme === 'dark' || theme === 'light' ? theme : 'light';
    } catch (error) {
        console.warn('Theme preference could not be loaded.', error);
        return 'light';
    }
}

function setTheme(theme, savePreference) {
    document.documentElement.dataset.theme = theme;
    syncChatTheme(theme);
    const isDark = theme === 'dark';

    if (themeToggle) {
        const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
        const icon = themeToggle.querySelector('.fa');
        const text = themeToggle.querySelector('span');

        themeToggle.setAttribute('aria-label', label);
        themeToggle.setAttribute('title', label);
        themeToggle.setAttribute('aria-pressed', String(isDark));

        if (icon) {
            icon.classList.toggle('fa-moon-o', !isDark);
            icon.classList.toggle('fa-sun-o', isDark);
        }

        if (text) {
            text.textContent = isDark ? 'Light mode' : 'Dark mode';
        }
    }

    if (savePreference) {
        try {
            window.localStorage.setItem(themeKey, theme);
        } catch (error) {
            console.warn('Theme preference could not be saved.', error);
        }
    }
}

setTheme(getSavedTheme(), false);

if (chatbotFrame) {
    chatbotFrame.addEventListener('load', function () {
        syncChatTheme(document.documentElement.dataset.theme);
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme, true);
    });
}
