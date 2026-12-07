(function () {
    'use strict';

    var html = document.documentElement;

    /* ---------- Тема ---------- */
    var themeToggle = document.getElementById('themeToggle');

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    var savedTheme = 'light';
    try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
    if (!savedTheme) {
        savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    /* ---------- Мобильное меню ---------- */
    var burger = document.getElementById('navBurger');
    var mobileMenu = document.getElementById('mobileMenu');

    function setMenu(open) {
        if (!burger || !mobileMenu) return;
        mobileMenu.classList.toggle('is-open', open);
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.classList.toggle('menu-open', open);
    }

    if (burger && mobileMenu) {
        burger.addEventListener('click', function () {
            setMenu(!mobileMenu.classList.contains('is-open'));
        });

        // Закрытие по клику на пункт
        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setMenu(false); });
        });

        // Закрытие по Esc
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setMenu(false);
        });

        // Если окно увеличили до десктопа — закрыть меню
        window.addEventListener('resize', function () {
            if (window.innerWidth > 900) setMenu(false);
        });
    }

    /* ---------- FAQ ---------- */
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var answer = btn.nextElementSibling;
            var isOpen = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
            var toggle = btn.querySelector('.faq-question__toggle');
            if (toggle) toggle.textContent = isOpen ? '+' : '–';
            if (answer) answer.hidden = isOpen;
        });
    });

    /* ---------- Форма (демо) ---------- */
    var form = document.getElementById('contactForm');
    var success = document.getElementById('formSuccess');
    var submitBtn = document.getElementById('formSubmit');
    var resetBtn = document.getElementById('formReset');

    function resetForm() {
        if (form) {
            form.reset();
            form.hidden = false;
        }
        if (success) success.hidden = true;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Отправляется...';
            }

            // Демо-режим: имитация отправки.
            // Для боевого режима замените action формы на свой Formspree ID
            // и удалите preventDefault()/setTimeout ниже.
            setTimeout(function () {
                form.hidden = true;
                if (success) success.hidden = false;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Отправить заявку';
                }
            }, 900);
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetForm);
    }

    /* ---------- Появление при скролле ---------- */
    var revealEls = document.querySelectorAll(
        '.advantage-card, .service-card, .price-card, .gallery-item, .review-card, .faq-item, .contact-form, .contacts__info, .section__title'
    );

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(function (el) {
            el.classList.add('reveal');
            observer.observe(el);
        });

        // Страховка: если что-то не сработало — показать через 2 секунды
        setTimeout(function () {
            revealEls.forEach(function (el) { el.classList.add('active'); });
        }, 2000);
    }
})();