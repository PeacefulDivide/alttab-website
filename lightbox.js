// Click a screenshot to view it larger. Arrow keys or the side buttons move between
// screenshots in the same group; Esc, the close button, or a click outside closes it.
(function () {
    var groups = document.querySelectorAll('.gallery, .featured-phones');
    if (!groups.length) return;

    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Screenshot viewer');
    box.innerHTML =
        '<button class="lightbox-close" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button class="lightbox-prev" aria-label="Previous screenshot"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<img alt="">' +
        '<button class="lightbox-next" aria-label="Next screenshot"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    document.body.appendChild(box);

    var big = box.querySelector('img');
    var prev = box.querySelector('.lightbox-prev');
    var next = box.querySelector('.lightbox-next');
    var closeBtn = box.querySelector('.lightbox-close');
    var current = [], index = 0, opener = null;

    function show(i) {
        index = (i + current.length) % current.length;
        big.src = current[index].src;
        big.alt = current[index].alt;
        var many = current.length > 1;
        prev.hidden = !many;
        next.hidden = !many;
    }

    function open(imgs, i, from) {
        current = imgs;
        opener = from;
        show(i);
        box.classList.add('open');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function close() {
        box.classList.remove('open');
        document.body.style.overflow = '';
        if (opener) opener.focus();
    }

    groups.forEach(function (group) {
        var imgs = Array.prototype.slice.call(group.querySelectorAll('img'));
        imgs.forEach(function (img, i) {
            img.classList.add('zoomable');
            img.tabIndex = 0;
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'View larger: ' + img.alt);
            img.addEventListener('click', function () { open(imgs, i, img); });
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(imgs, i, img); }
            });
        });
    });

    prev.addEventListener('click', function (e) { e.stopPropagation(); show(index - 1); });
    next.addEventListener('click', function (e) { e.stopPropagation(); show(index + 1); });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    big.addEventListener('click', function (e) { e.stopPropagation(); });

    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft' && current.length > 1) show(index - 1);
        else if (e.key === 'ArrowRight' && current.length > 1) show(index + 1);
    });
})();
