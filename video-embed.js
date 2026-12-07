// Click-to-play YouTube embeds: the page shows a local poster image, and the
// privacy-enhanced YouTube player is only loaded after the visitor presses play.
document.querySelectorAll('.video-embed').forEach(function (embed) {
    var id = embed.getAttribute('data-youtube-id');

    // Hide the block (and its note) until a real video ID is filled in
    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) {
        embed.hidden = true;
        var note = embed.nextElementSibling;
        if (note && note.classList.contains('video-note')) note.hidden = true;
        return;
    }

    var button = embed.querySelector('.video-play');
    button.addEventListener('click', function () {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
        iframe.title = embed.getAttribute('data-title') || 'Video';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        embed.replaceChildren(iframe);
    });
});
