
        // Image Lightbox Functionality. Uses the shared body-scroll lock from
        // site-core.js when available so nested overlays don't
        // step on each other's body.style.overflow value.
        (function () {
            function initializeImageLightbox() {
                var lightboxOverlay = document.getElementById('imageLightboxOverlay');
                var lightboxImage = document.getElementById('lightboxImage');
                var lightboxCaption = document.getElementById('lightboxCaption');
                var lightboxClose = document.getElementById('lightboxClose');

            if (!lightboxOverlay || !lightboxImage || !lightboxCaption || !lightboxClose) {
                return;
            }
            if (lightboxOverlay.dataset.aotBound === '1') return;
            lightboxOverlay.dataset.aotBound = '1';

                var clickableImages = document.querySelectorAll('.clickable-image');
                var isOpen = false;
                var opener = null;

                function lockScroll() {
                    if (window.AllOfTechScroll && typeof window.AllOfTechScroll.lock === 'function') {
                        window.AllOfTechScroll.lock();
                    } else {
                        document.body.style.overflow = 'hidden';
                    }
                }
                function unlockScroll() {
                    if (window.AllOfTechScroll && typeof window.AllOfTechScroll.unlock === 'function') {
                        window.AllOfTechScroll.unlock();
                    } else {
                        document.body.style.overflow = '';
                    }
                }

                function openLightbox(imageSrc, imageAlt) {
                    lightboxImage.src = imageSrc;
                    lightboxImage.alt = imageAlt || '';
                    lightboxCaption.textContent = imageAlt || '';
                    lightboxOverlay.classList.add('active');
                    if (!isOpen) {
                        isOpen = true;
                        opener = document.activeElement;
                        lightboxOverlay.setAttribute('aria-hidden', 'false');
                        window.setTimeout(function () { lightboxClose.focus(); }, 50);
                        lockScroll();
                    }
                }

                function closeLightbox() {
                    if (!isOpen) return;
                    isOpen = false;
                    lightboxOverlay.classList.remove('active');
                    lightboxOverlay.setAttribute('aria-hidden', 'true');
                    unlockScroll();
                    if (opener && opener.focus) opener.focus({ preventScroll: true });
                }

                clickableImages.forEach(function (imageContainer) {
                    imageContainer.addEventListener('click', function (e) {
                        if (e.target.closest('.cs-site-badge')) return;
                        e.preventDefault();
                        var imageSrc = this.getAttribute('data-image-src');
                        var imageAlt = this.getAttribute('data-image-alt');
                        if (imageSrc) openLightbox(imageSrc, imageAlt);
                    });
                });

                lightboxImage.addEventListener('error', function () {
                    this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%231a0b2e" width="800" height="600"/%3E%3Ctext fill="%2300ffff" font-family="monospace" font-size="20" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage Not Found%3C/text%3E%3C/svg%3E';
                });

                lightboxClose.addEventListener('click', closeLightbox);
                lightboxOverlay.addEventListener('click', function (e) {
                    if (e.target === lightboxOverlay) closeLightbox();
                });

                document.addEventListener('keydown', function (e) {
                    if (e.key === 'Escape' && isOpen) closeLightbox();
                });
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initializeImageLightbox, { once: true });
            } else {
                initializeImageLightbox();
            }
            window.addEventListener('aot:content-mounted', initializeImageLightbox);
        })();

        // Silent looping case-study reels — decode and play only while on screen.
        (function () {
            var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            var observer = null;

            function forcePlay(el) {
                if (reduceMotion || !el || document.hidden || el.dataset.userPaused === '1') return;
                el.defaultMuted = true;
                el.muted = true;
                el.playsInline = true;
                el.loop = true;
                if (el.preload === 'none') el.preload = 'metadata';
                var attempt = el.play();
                if (attempt) void attempt.catch(function () {});
            }

            function pauseOffscreen(el) {
                if (!el || el.paused) return;
                el.pause();
            }

            function ensureObserver() {
                if (observer || typeof IntersectionObserver === 'undefined') return observer;
                observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) forcePlay(entry.target);
                        else pauseOffscreen(entry.target);
                    });
                }, { rootMargin: '80px 0px', threshold: 0.2 });
                return observer;
            }

            function initLoopVideos() {
                document.querySelectorAll('video.cs-loop-video').forEach(function (el) {
                    if (el.dataset.aotBound === '1') return;
                    el.dataset.aotBound = '1';
                    el.addEventListener('ended', function () { forcePlay(el); });
                    var io = ensureObserver();
                    if (io) io.observe(el);
                    else forcePlay(el);
                });
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initLoopVideos, { once: true });
            } else {
                initLoopVideos();
            }
            window.addEventListener('aot:content-mounted', initLoopVideos);
            document.addEventListener('visibilitychange', function () {
                document.querySelectorAll('video.cs-loop-video').forEach(function (el) {
                    if (document.hidden) pauseOffscreen(el);
                    else if (el.dataset.aotBound === '1') {
                        var rect = el.getBoundingClientRect();
                        if (rect.top < window.innerHeight && rect.bottom > 0) forcePlay(el);
                    }
                });
            });
        })();
    

        // Showcase interactions: reveals, before/after slider, phone,
        // scene picker, self-playing chat, and count-up numbers.
        (function () {
            var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            // Run fn the first time each element is properly on screen.
            function once(selector, threshold, prepare, fn) {
                document.querySelectorAll('.csx ' + selector).forEach(function (el) {
                    if (el.dataset.csBound === '1') return;
                    el.dataset.csBound = '1';
                    if (still || typeof IntersectionObserver === 'undefined') return;
                    if (prepare(el) === false) return;
                    var io = new IntersectionObserver(function (entries) {
                        if (!entries.some(function (e) { return e.isIntersecting; })) return;
                        io.disconnect();
                        fn(el);
                    }, { threshold: threshold });
                    io.observe(el);
                });
            }

            function initCompare(el) {
                if (el.dataset.csInput === '1') return;
                el.dataset.csInput = '1';
                var input = el.querySelector('input');
                input.addEventListener('input', function () {
                    el.dataset.csUsed = '1';
                    el.style.setProperty('--pos', input.value + '%');
                });
            }

            // One sweep shows people that the handle moves.
            function sweep(el) {
                var input = el.querySelector('input');
                var began = performance.now();
                (function step(now) {
                    if (el.dataset.csUsed === '1') return;
                    var t = Math.min(1, Math.max(0, now - began) / 1800);
                    var value = 50 + Math.sin(t * Math.PI * 2) * 34 * (1 - t * 0.4);
                    if (t === 1) value = 50;
                    input.value = value;
                    el.style.setProperty('--pos', value + '%');
                    if (t < 1) requestAnimationFrame(step);
                })(began);
            }

            function countUp(el) {
                var goal = Number(el.dataset.csCount);
                var began = performance.now();
                (function step(now) {
                    var t = Math.min(1, Math.max(0, now - began) / 1500);
                    el.textContent = Math.round(goal * (1 - Math.pow(1 - t, 3))) + '%';
                    if (t < 1) requestAnimationFrame(step);
                })(began);
            }

            function playChat(el) {
                var log = el.querySelector('.csx-chat__log');
                var replay = el.querySelector('[data-cs-replay]');
                var messages = Array.prototype.slice.call(el.querySelectorAll('.csx-msg'));
                function follow() {
                    log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
                }
                function run() {
                    replay.hidden = true;
                    messages.forEach(function (m) { m.classList.remove('is-sent'); });
                    el.classList.add('is-playing');
                    (function next(i) {
                        if (i >= messages.length) { replay.hidden = false; return; }
                        var fromUser = messages[i].classList.contains('csx-msg--user');
                        var instant = messages[i].matches('.csx-track, .csx-note');
                        if (!fromUser && !instant) { el.classList.add('is-typing'); follow(); }
                        window.setTimeout(function () {
                            el.classList.remove('is-typing');
                            messages[i].classList.add('is-sent');
                            follow();
                            next(i + 1);
                        }, instant ? 600 : fromUser ? 900 : 1100);
                    })(0);
                }
                if (replay.dataset.csBound !== '1') {
                    replay.dataset.csBound = '1';
                    replay.addEventListener('click', run);
                }
                run();
            }

            function initReel(reel) {
                if (reel.dataset.csBound === '1') return;
                reel.dataset.csBound = '1';
                var video = reel.querySelector('video');
                var scenes = Array.prototype.slice.call(reel.querySelectorAll('[data-cs-seek]'));
                function mark() {
                    var active = 0;
                    scenes.forEach(function (b, i) {
                        if (video.currentTime >= Number(b.dataset.csSeek) - 0.05) active = i;
                    });
                    scenes.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === active)); });
                }
                video.addEventListener('timeupdate', mark);
                video.addEventListener('seeked', mark);
                scenes.forEach(function (button) {
                    button.addEventListener('click', function () {
                        function go() {
                            video.currentTime = Number(button.dataset.csSeek);
                            delete video.dataset.userPaused;
                            var attempt = video.play();
                            if (attempt) attempt.catch(function () {});
                        }
                        if (video.readyState > 0) return go();
                        video.addEventListener('loadedmetadata', go, { once: true });
                        video.preload = 'auto';
                        video.load();
                    });
                });
            }

            function initToggle(button) {
                if (button.dataset.csBound === '1') return;
                button.dataset.csBound = '1';
                var video = button.parentElement.querySelector('video');
                function sync() {
                    button.classList.toggle('is-paused', video.paused);
                    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
                }
                video.addEventListener('play', sync);
                video.addEventListener('pause', sync);
                button.addEventListener('click', function () {
                    if (video.paused) {
                        delete video.dataset.userPaused;
                        video.muted = true;
                        var attempt = video.play();
                        if (attempt) attempt.catch(function () {});
                    } else {
                        video.dataset.userPaused = '1';
                        video.pause();
                    }
                });
                sync();
            }

            function init() {
                document.querySelectorAll('.csx [data-cs-compare]').forEach(initCompare);
                document.querySelectorAll('.csx [data-cs-reel]').forEach(initReel);
                document.querySelectorAll('.csx [data-cs-toggle]').forEach(initToggle);
                once('[data-cs-reveal]', 0.08, function (el) {
                    if (el.getBoundingClientRect().top < window.innerHeight) return false;
                    el.classList.add('cs-wait');
                }, function (el) { el.classList.remove('cs-wait'); });
                once('[data-cs-compare]', 0.6, function () {}, sweep);
                once('[data-cs-count]', 0.6, function () {}, countUp);
                once('[data-cs-chat]', 0.4, function (el) { el.classList.add('is-playing'); }, playChat);
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init, { once: true });
            } else {
                init();
            }
            window.addEventListener('aot:content-mounted', init);
        })();
