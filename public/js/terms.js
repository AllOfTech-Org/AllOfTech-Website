// Terms & Privacy page: contents rail that follows your reading position,
// copy-a-link clause numbers, print button, and diagrams that draw in.
(function () {
    function init() {
        var page = document.querySelector('.tc-page');
        if (!page || page.dataset.tcReady === '1') return;
        page.dataset.tcReady = '1';

        var links = Array.prototype.slice.call(page.querySelectorAll('[data-tc-index]'));
        var sections = Array.prototype.slice.call(page.querySelectorAll('[data-tc-section]'));
        var bar = page.querySelector('[data-tc-progress]');
        var panel = page.querySelector('[data-tc-index-panel]');
        var toast = page.querySelector('[data-tc-toast]');
        var article = page.querySelector('.tc-doc-body');
        var compact = window.matchMedia('(max-width: 960px)');

        // Phones start with the contents folded away.
        if (panel && compact.matches) panel.open = false;

        var current = '';
        function setActive(id) {
            if (id === current) return;
            current = id;
            links.forEach(function (link) {
                var on = link.dataset.tcIndex === id;
                link.classList.toggle('is-active', on);
                if (on) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }

        var frame = 0;
        function update() {
            frame = 0;
            if (!page.isConnected) {
                unbind();
                return;
            }
            var line = window.innerHeight * 0.3;
            var id = sections.length ? sections[0].id : '';
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].getBoundingClientRect().top > line) break;
                id = sections[i].id;
            }
            setActive(id);

            if (bar && article) {
                var box = article.getBoundingClientRect();
                var travel = Math.max(1, box.height - window.innerHeight * 0.7);
                var progress = Math.min(1, Math.max(0, (line - box.top) / travel));
                bar.style.transform = 'scaleX(' + progress.toFixed(3) + ')';
            }
        }

        function onScroll() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        function unbind() {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();

        var toastTimer = 0;
        function say(message) {
            if (!toast) return;
            toast.textContent = message;
            toast.classList.add('is-on');
            window.clearTimeout(toastTimer);
            toastTimer = window.setTimeout(function () {
                toast.classList.remove('is-on');
            }, 1800);
        }

        function flash(item) {
            item.classList.add('is-flash');
            window.setTimeout(function () {
                item.classList.remove('is-flash');
            }, 1600);
        }

        // site-core.js already smooth-scrolls hash links; this only adds the
        // extras: copy the clause link, keep it in the address bar, highlight.
        page.addEventListener('click', function (event) {
            var target = event.target;
            if (!(target instanceof Element)) return;

            var num = target.closest('[data-tc-copy]');
            if (num) {
                var hash = num.getAttribute('href');
                var url = window.location.origin + window.location.pathname + hash;
                if (window.history && window.history.replaceState) window.history.replaceState(null, '', hash);
                var item = num.closest('.tc-clause__item');
                if (item) flash(item);
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(url).then(
                        function () { say('Link to clause ' + num.textContent + ' copied'); },
                        function () {}
                    );
                }
                return;
            }

            var indexLink = target.closest('[data-tc-index]');
            if (indexLink && panel && compact.matches) panel.open = false;

            if (target.closest('[data-tc-print]')) window.print();
        });

        // Opening a shared clause link lands on that clause and highlights it.
        if (window.location.hash) {
            var landed = null;
            try {
                landed = page.querySelector(window.location.hash);
            } catch (_) {}
            if (landed && landed.classList.contains('tc-clause__item')) {
                window.setTimeout(function () {
                    landed.scrollIntoView({ block: 'center' });
                    flash(landed);
                }, 300);
            }
        }

        var figures = page.querySelectorAll('.tc-fig');
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('is-inview');
                        io.unobserve(entry.target);
                    });
                },
                { rootMargin: '0px 0px -12% 0px' }
            );
            figures.forEach(function (figure) { io.observe(figure); });
        } else {
            figures.forEach(function (figure) { figure.classList.add('is-inview'); });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
    window.addEventListener('aot:content-mounted', init);
})();
