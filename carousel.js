// "More from AltTab" carousel: the row scrolls and snaps on its own (swipe, trackpad,
// keyboard). This file only wires up the arrow buttons and hides them when everything fits.
document.querySelectorAll('.more-from').forEach(function (section) {
    var row = section.querySelector('.more-apps');
    var nav = section.querySelector('.more-nav');
    var buttons = section.querySelectorAll('.more-btn');
    if (!row || !nav) return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function update() {
        var max = row.scrollWidth - row.clientWidth;
        nav.hidden = max <= 8;
        buttons[0].disabled = row.scrollLeft <= 8;
        buttons[1].disabled = row.scrollLeft >= max - 8;
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            var card = row.querySelector('.more-app');
            var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
            var step = card ? card.offsetWidth + gap : row.clientWidth;
            row.scrollBy({
                left: step * Number(button.dataset.dir),
                behavior: reduceMotion.matches ? 'auto' : 'smooth'
            });
        });
    });

    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
});
