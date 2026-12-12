// Light/dark theme toggle.
// The visitor's choice is saved in this browser only (localStorage), never sent anywhere.
// With no saved choice, the site follows the system setting (see style.css).
(function () {
    var root = document.documentElement;
    var media = window.matchMedia('(prefers-color-scheme: light)');

    function current() {
        return root.dataset.theme || (media.matches ? 'light' : 'dark');
    }

    function label(button) {
        var next = current() === 'dark' ? 'light' : 'dark';
        button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
        button.title = 'Switch to ' + next + ' theme';
    }

    var button = document.querySelector('.theme-toggle');
    if (!button) return;
    label(button);

    button.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch (e) { }
        label(button);
    });

    // Keep the label right if the system theme changes while the page is open.
    media.addEventListener('change', function () { label(button); });
})();
