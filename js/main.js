// Keep the same navigation links available on both layouts.
const header = document.querySelector('.site-header');
const menuToggle = header.querySelector('.menu-toggle');
const menu = header.querySelector('nav');
header.classList.add('menu-ready');
menuToggle.hidden = false;

function setMenu(open) {
    header.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', document.documentElement.lang === 'ms'
        ? (open ? 'Tutup menu' : 'Buka menu') : (open ? 'Close menu' : 'Open menu'));
    if (open) menu.querySelector('a').focus({ preventScroll:true });
}
menuToggle.addEventListener('click', () => setMenu(!header.classList.contains('open')));
header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
        setMenu(false);
        menuToggle.focus();
    }
});
document.addEventListener('click', event => {
    if (header.classList.contains('open') && !menuToggle.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(max-width:920px)').addEventListener('change', () => setMenu(false));

// Keep the page's WhatsApp destination, including any selected product.
const inlineChat = document.querySelector('.closing .whatsapp, .contact-actions .whatsapp');
const quickChat = inlineChat.cloneNode(false);
quickChat.className = 'whatsapp quick-chat';
quickChat.setAttribute('aria-label', 'Chat with Pro Event on WhatsApp');
quickChat.title = 'Chat on WhatsApp';
quickChat.append(inlineChat.querySelector('svg').cloneNode(true));
menuToggle.before(quickChat);

// Restore the desktop shortcut as the inline action scrolls away.
if ('IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.intersectionRatio >= .98) visible.add(entry.target);
            else visible.delete(entry.target);
        }
        quickChat.classList.toggle('has-alternative', visible.size > 0);
    }, { threshold:.98, rootMargin:'-80px 0px -6px' });
    document.querySelectorAll('main .btn[href^="https://wa.me/"]').forEach(link => observer.observe(link));
}

function enableSwipe(element, move) {
    let start;
    element.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive:true });
    element.addEventListener('touchend', event => {
        if (!start) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2) {
            move(dx < 0 ? 1 : -1);
        }
        start = null;
    });
}

const hero = document.querySelector('.hero');
if (hero) {
    // Keep links to sections of the former homepage useful.
    function routePreviousSection() {
        const destinations = {
            '#about': 'about',
            '#stats': 'about#why-us',
            '#process': 'services#process',
            '#faq': 'faq'
        };
        const destination = destinations[location.hash];
        if (destination) location.replace(destination);
    }
    window.addEventListener('hashchange', routePreviousSection);
    routePreviousSection();

    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 25);
    window.addEventListener('scroll', updateHeader, { passive:true });
    updateHeader();

    const images = [...hero.querySelectorAll('.slides img')];
    const controls = hero.querySelector('.controls');
    const rotation = controls.querySelector('.rotation');
    const progress = controls.querySelector('.progress');
    const ring = rotation.querySelector('circle');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    controls.hidden = false;
    let index = 0;
    let visible = false;
    let automatic = true;
    let clock;
    const pans = [];

    // The drawn ring is also the clock. Pausing preserves the exact frame and remaining time.
    function syncPlayback() {
        const enabled = motion.matches && ring.animate && 'IntersectionObserver' in window;
        rotation.hidden = !enabled;
        rotation.classList.toggle('paused', !automatic);
        rotation.setAttribute('aria-label', automatic ? 'Pause slideshow' : 'Play slideshow');
        progress.setAttribute('aria-live', enabled && automatic ? 'off' : 'polite');
        if (!enabled) {
            clock?.cancel();
            pans.forEach(pan => pan.cancel());
            clock = null;
            return;
        }
        if (!automatic || !visible || document.hidden) {
            clock?.pause();
            pans[index]?.pause();
            return;
        }
        if (!clock) {
            const timing = { duration:6500, fill:'forwards' };
            clock = ring.animate({ strokeDashoffset:[100, 0] }, timing);
            pans[index] = images[index].animate({ transform:['scale(1)', 'scale(1.12)'] }, timing);
            clock.onfinish = () => changeSlide(1, true);
        } else {
            clock.play();
            pans[index].play();
        }
    }
    function changeSlide(direction, auto = false) {
        if (!auto) automatic = false;
        clock?.cancel();
        // Keep the outgoing photo at its current scale throughout the transition.
        pans[index]?.pause();
        clock = null;
        images[index].classList.remove('active');
        images[index].setAttribute('aria-hidden', 'true');
        index = (index + direction + images.length) % images.length;
        // Drop a previous pan before returning to this photo.
        pans[index]?.cancel();
        hero.classList.add('cycled');
        hero.classList.toggle('reverse', direction < 0);
        images[index].classList.add('active');
        images[index].removeAttribute('aria-hidden');
        controls.querySelector('#slide-number').textContent = String(index + 1).padStart(2, '0');
        controls.querySelector('#slide-description').textContent = images[index].alt;
        controls.style.setProperty('--progress', (index + 1) / images.length);
        syncPlayback();
    }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            visible = entry.intersectionRatio >= .15;
            syncPlayback();
        }, { threshold:.15 }).observe(hero);
    }
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', syncPlayback);
    rotation.addEventListener('click', () => {
        automatic = !automatic;
        syncPlayback();
    });
    hero.addEventListener('focusin', event => {
        if (event.target !== rotation && event.target.matches(':focus-visible')) {
            automatic = false;
            syncPlayback();
        }
    });
    syncPlayback();
    controls.querySelector('.previous').addEventListener('click', () => changeSlide(-1));
    controls.querySelector('.next').addEventListener('click', () => changeSlide(1));
    enableSwipe(hero, changeSlide);
}

// Reveal a row in reading order, including the first screen of a new page or filter.
if ('IntersectionObserver' in window) {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const entrances = new IntersectionObserver(entries => {
        const groups = new Map();
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const item = entry.target;
            entrances.unobserve(item);
            if (!motion.matches || entry.boundingClientRect.top < 0 || item.matches(':target, :focus-within')) continue;
            const order = groups.get(item.parentElement) || 0;
            groups.set(item.parentElement, order + 1);
            const limit = item.parentElement.matches('.logos') ? 5 : 3;
            item.style.setProperty('--stagger', Math.min(order, limit) * 95 + 'ms');
            item.classList.add('entering');
        }
    }, { rootMargin:'0px 0px -12px' });
    document.querySelectorAll([
        '.section-heading', '.guide-card', '.split .eyebrow + h2', '.reasons .eyebrow + h2', '#process h2',
        '.logos img', '.work-card', '.product-item', '.product-info > .product-picture',
        '.feature img', '.detail', '.service-photo', '.list details', '.reasons-list li',
        '.project-film', '.certificates', '.steps article', '.review-grid figure', '.closing .wrap'
    ].join(',')).forEach(item => entrances.observe(item));
    function replayGrid(selector) {
        document.querySelectorAll(selector).forEach(item => {
            entrances.unobserve(item);
            item.classList.remove('entering');
            entrances.observe(item);
        });
    }
    document.querySelector('.filters')?.addEventListener('click', event => {
        if (event.target.closest('button')) replayGrid('.work-card');
    });
    document.querySelector('#productCategory')?.addEventListener('change', () => replayGrid('.product-item'));
    document.querySelector('#clearFilters')?.addEventListener('click', () => replayGrid('.product-item'));
    const finishEntrance = event => {
        if (event.animationName !== 'enter-section') return;
        event.target.classList.remove('entering');
        event.target.style.removeProperty('--stagger');
    };
    document.addEventListener('animationend', finishEntrance);
    document.addEventListener('animationcancel', finishEntrance);
}

// Start the film when it comes into view. Respect a visitor who pauses it.
const film = document.querySelector('#maxis-film');
if (film) {
    const showFilmError = () => {
        film.hidden = true;
        document.querySelector('.film-error').hidden = false;
    };
    film.addEventListener('error', showFilmError);
    if (film.error) showFilmError();

    if ('IntersectionObserver' in window) {
        let inView = false;
        let resume = true;
        function syncFilm() {
            if (inView && !document.hidden) {
                if (resume && film.paused && !film.error) {
                    // The native controls still work if automatic playback is blocked.
                    film.play().catch(() => {});
                }
            } else if (!film.paused) {
                film.pause();
            }
        }
        film.addEventListener('play', () => {
            resume = true;
            syncFilm();
        });
        film.addEventListener('pause', () => {
            if (inView && !document.hidden && film.paused) resume = false;
        });
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.intersectionRatio >= .25;
            syncFilm();
        }, { threshold:.25 });
        observer.observe(film);
        document.addEventListener('visibilitychange', syncFilm);
    }
}

// An open service also applies to the page-level enquiry buttons.
const serviceOptions = document.querySelectorAll('.list details[name="service"]');
if (serviceOptions.length) {
    const actions = document.querySelectorAll('a.btn[href="contact"]');
    const originalChat = inlineChat.href;
    function updateServiceLinks() {
        const link = document.querySelector('.list details[name="service"][open] a[href*="?service="]');
        actions.forEach(action => { action.href = link?.href || 'contact'; });
        const name = link && new URL(link.href).searchParams.get('service');
        const destination = name
            ? 'https://wa.me/60183570998?text=' + encodeURIComponent('Hi Pro Event, could I get a quote for ' + name + '?')
            : originalChat;
        inlineChat.href = quickChat.href = destination;
    }
    serviceOptions.forEach(option => option.addEventListener('toggle', updateServiceLinks));
    updateServiceLinks();
}

// Preserve the chosen reference independently of the visitor's editable brief.
const brief = document.getElementById('cf-message');
if (brief) {
    const form = brief.form;
    const query = new URLSearchParams(location.search);
    const service = document.getElementById('cf-service');
    const referenceBox = form.querySelector('.quote-reference');
    const reference = referenceBox.querySelector('input');
    const isProject = query.has('project');
    const selection = (query.get(isProject ? 'project' : 'product') || '').replace(/\s+/g, ' ').trim().slice(0,120);
    let ms = query.get('lang') === 'ms';
    const language = document.getElementById('quote-language');
    const projectIntro = () => isProject
        ? (ms ? 'Saya ingin meminta sebut harga untuk projek seperti ' : 'I would like a quote for a project similar to ') + selection + '.'
        : (ms ? 'Saya ingin meminta sebut harga untuk ' : 'I would like a quote for ') + selection + '.';
    let initialBrief = projectIntro();
    const requested = query.get('service');
    if (requested && [...service.options].some(item => item.value === requested)) {
        service.value = requested;
    }
    if (selection) {
        referenceBox.hidden = false;
        reference.disabled = false;
        reference.value = selection;
        referenceBox.querySelector('span').textContent = isProject ? 'Project reference' : 'Selected product';
        referenceBox.querySelector('strong').textContent = selection;
        brief.value = initialBrief + '\n\n';
    }
    // Only a known guide with the selected service can supply an example.
    // Never accept a message or file link from the URL.
    const key = query.get('example');
    const exampleBox = form.querySelector('.quote-example');
    const candidate = key && window.guideBriefs && Object.hasOwn(window.guideBriefs, key) && window.guideBriefs[key];
    let example = !selection && candidate && service.value && candidate.service === service.value &&
        requested === service.value ? candidate : null;
    const exampleText = () => ms ? example.ms : example.en;
    if (example) {
        exampleBox.hidden = false;
        if (!brief.value) brief.value = exampleText();
    }
    function clearExample() {
        if (!example) return;
        // Keep visitor edits. Only remove text we can identify as the original prompt.
        brief.value = brief.value.replace(example.en, '').replace(example.ms, '');
        exampleBox.hidden = true;
        example = null;
    }
    const sizeLabel = form.querySelector('label[for="cf-size"]');
    const size = document.getElementById('cf-size');
    const date = document.getElementById('cf-date');
    const files = document.getElementById('cf-files');
    const notice = document.getElementById('reference-update');
    const quoteChat = form.querySelector('.quote-chat .whatsapp');
    const fileChoice = document.getElementById('quote-file-choice');
    const includeFile = document.getElementById('include-whatsapp-file');
    let selectedFile = '';
    let chosenDuringLoad = '';
    includeFile.addEventListener('change', () => {
        chosenDuringLoad = includeFile.checked && document.readyState !== 'complete' ? files.value : '';
    });
    form.querySelector('.quote-chat').hidden = false;

    // The same input may describe three different things. Only submit its visible value.
    const sizes = new Map();
    let currentSize;
    let currentService = service.value;
    function updateSizePrompt() {
        const booth = ['Booth Design & Fabrication', 'Booth Installation Only'].includes(service.value);
        const event = service.value === 'Event Management' ||
            (['AV, Lighting & Stage Production', 'Photo & Video'].includes(service.value) && (isProject || referenceBox.hidden));
        const next = booth ? 'Booth size' : event ? 'Expected guests' : 'Size or quantity';
        if (currentSize && currentSize !== next) {
            sizes.set(currentSize, size.value);
            size.value = sizes.get(next) || '';
        }
        currentSize = next;
        sizeLabel.textContent = ms ? (booth ? 'Saiz reruai' : event ? 'Anggaran tetamu' : 'Saiz atau kuantiti') : next;
        size.placeholder = (ms ? 'cth. ' : 'e.g. ') + (booth ? '6 × 3 m' :
            event ? (ms ? '150 orang' : '150 guests') : (ms ? '3 × 2 m atau 10 unit' : '3 × 2 m or 10 units'));
    }
    function updateQuoteUrl() {
        const url = new URL(location.href);
        if (referenceBox.hidden) {
            url.searchParams.delete('project');
            url.searchParams.delete('product');
        }
        if (ms) url.searchParams.set('lang', 'ms');
        else url.searchParams.delete('lang');
        if (!example) url.searchParams.delete('example');
        if (!service.value) url.searchParams.delete('service');
        else if (url.searchParams.has('service')) url.searchParams.set('service', service.value);
        if (url.href !== location.href) history.replaceState(history.state, '', url);
    }
    function visitorNotes() {
        // Visitors can type on either side of the prefilled sentence.
        const prefill = initialBrief + '\n\n';
        return brief.value.replace(brief.value.includes(prefill) ? prefill : initialBrief, '');
    }
    function clearReference() {
        referenceBox.hidden = true;
        reference.disabled = true;
        reference.value = '';
        brief.value = visitorNotes();
        if (notice) notice.textContent = referenceRemoved();
    }
    function referenceRemoved() {
        return ms ? (isProject ? 'Rujukan projek dibuang.' : 'Rujukan produk dibuang.')
            : (isProject ? 'Project reference removed.' : 'Product reference removed.');
    }
    function updateMinimumDate() {
        // Events are in Sabah (UTC+8), even when the visitor is overseas.
        date.min = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
    }
    function validFileLink(value) {
        if (!value) return true;
        // Only parse the link locally. Never fetch or preview a visitor's files.
        if (!/^https:\/\/[^@/\\?#\s]+([/?#][^\s\\]*)?$/i.test(value)) return false;
        try {
            const labels = new URL(value).hostname.split('.');
            return labels.length > 1 && !/^\d+$/.test(labels[labels.length - 1]) &&
                labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
        } catch {
            return false;
        }
    }
    const serviceNames = {
        '': 'Pilih perkhidmatan',
        'Event Management': 'Pengurusan Acara',
        'Creative & Design': 'Kreatif & Reka Bentuk',
        'Booth Design & Fabrication': 'Reka Bentuk & Binaan Reruai',
        'Booth Installation Only': 'Pemasangan Reruai Sahaja',
        'Event Carpentry & Custom Fabrication': 'Pertukangan & Binaan Khas',
        'Event Decoration': 'Hiasan Acara',
        'AV, Lighting & Stage Production': 'Audiovisual, Lampu & Pentas',
        'Printing & Branding Solutions': 'Percetakan & Penjenamaan',
        'Photo & Video': 'Fotografi & Video',
        'Event Rental': 'Sewaan Peralatan Acara',
        'Logistics, Installation & Manpower': 'Logistik, Pemasangan & Kru',
        'Other / Not Sure': 'Lain-lain / Belum Pasti'
    };
    function renderLanguage() {
        document.documentElement.lang = ms ? 'ms' : 'en';
        document.title = (ms ? 'Sebut Harga Acara atau Pameran' : 'Get an Event or Exhibition Quote') + ' | Pro Event & Exhibit Works';
        const switchText = language.querySelector('span');
        switchText.lang = ms ? 'en' : 'ms';
        switchText.textContent = ms ? 'English' : 'Bahasa Melayu';
        document.querySelectorAll('[data-ms]').forEach(node => {
            // Keep icons, required markers and the heading's accent in place.
            node.dataset.en ??= node.firstChild.nodeValue;
            node.firstChild.nodeValue = ms ? node.dataset.ms : node.dataset.en;
            if (node.dataset.ms === 'Panduan') node.href = ms ? 'panduan' : 'insights';
            if (node.dataset.ms === 'Notis privasi') node.href = ms ? 'privasi' : 'privacy';
        });
        document.querySelectorAll('[data-ms-placeholder]').forEach(input => {
            input.dataset.enPlaceholder ??= input.placeholder;
            input.placeholder = ms ? input.dataset.msPlaceholder : input.dataset.enPlaceholder;
        });
        for (const option of service.options) {
            // Freeze the form value before changing the display text.
            if (!option.hasAttribute('value')) option.value = option.textContent;
            option.textContent = ms ? (serviceNames[option.value] || option.value) : option.value || 'Select a service';
        }
        menu.setAttribute('aria-label', ms ? 'Utama' : 'Main');
        menuToggle.setAttribute('aria-label', ms ? 'Buka menu' : 'Open menu');
        quickChat.setAttribute('aria-label', ms ? 'Hubungi Pro Event melalui WhatsApp' : 'Chat with Pro Event on WhatsApp');
        quickChat.title = ms ? 'Buka WhatsApp' : 'Chat on WhatsApp';
        const general = ms ? 'Hai Pro Event, saya ingin bertanya tentang acara yang akan datang.'
            : 'Hi Pro Event, I’d like to discuss an upcoming event.';
        inlineChat.href = quickChat.href = 'https://wa.me/60183570998?text=' + encodeURIComponent(general);
        document.querySelector('.call-now').setAttribute('aria-label', ms ? 'Telefon 018-357 0998' : 'Call now on 018-357 0998');
        referenceBox.querySelector('button').setAttribute('aria-label', ms ? 'Buang rujukan' : 'Remove reference');
        referenceBox.querySelector('span').textContent = ms ? (isProject ? 'Rujukan projek' : 'Produk pilihan')
            : (isProject ? 'Project reference' : 'Selected product');
        if (notice.textContent) notice.textContent = referenceRemoved();
        form.querySelector('label[for="cf-files"]').textContent = ms ? 'Pautan fail atau folder (pilihan)' : 'Shared file or folder link (optional)';
        files.title = ms ? 'Gunakan pautan https:// tanpa nama pengguna atau kata laluan.' : 'Use an https:// sharing link without a username or password.';
    }
    function validateFields() {
        brief.setCustomValidity(brief.value && !brief.value.trim()
            ? (ms ? 'Sila berikan butiran ringkas projek.' : 'Please enter a brief description.') : '');
        files.setCustomValidity(validFileLink(files.value) ? '' : ms
            ? 'Masukkan pautan penuh https:// tanpa butiran log masuk atau biarkan ruangan ini kosong.'
            : 'Paste a full https:// sharing link without login details, or leave this field blank.');
        if (!language) return;
        const name = document.getElementById('cf-name');
        const email = document.getElementById('cf-email');
        service.setCustomValidity(ms && !service.value ? 'Sila pilih perkhidmatan.' : '');
        if (ms && !brief.value.trim()) brief.setCustomValidity('Sila berikan butiran ringkas projek.');
        name.setCustomValidity(ms && !name.value.trim() ? 'Sila masukkan nama penuh.' : '');
        email.setCustomValidity(ms && (!email.value || email.validity.typeMismatch) ? 'Sila masukkan alamat e-mel yang sah.' : '');
        date.setCustomValidity(ms && (date.validity.badInput || date.validity.rangeUnderflow) ? 'Sila pilih tarikh hari ini atau tarikh akan datang.' : '');
    }
    function updateDraft() {
        if (currentService !== service.value) {
            // A product is still relevant when the buyer corrects the type of work.
            if (isProject && !referenceBox.hidden && currentService) clearReference();
            clearExample();
            currentService = service.value;
            updateQuoteUrl();
        }
        updateSizePrompt();
        validateFields();
        const value = id => document.getElementById(id).value.trim();
        const withReference = !referenceBox.hidden;
        const greeting = ms ? 'Hai Pro Event, ' : 'Hi Pro Event, ';
        const message = [greeting + (withReference ? initialBrief : ms ? 'saya ingin meminta sebut harga.' : 'I would like a quote.')];
        const notes = (withReference ? visitorNotes() : brief.value).trim();
        if (service.value) message.push(ms ? 'Perkhidmatan: ' + serviceNames[service.value] : 'Service: ' + service.value);
        if (date.value && date.validity.valid) message.push(ms ? 'Tarikh: ' + date.value.split('-').reverse().join('/') : 'Date: ' + date.value);
        if (value('cf-venue')) message.push((ms ? 'Lokasi: ' : 'Venue: ') + value('cf-venue'));
        if (size.value.trim()) message.push(sizeLabel.textContent + ': ' + size.value.trim());
        if (value('cf-budget')) message.push((ms ? 'Bajet (RM): ' : 'Budget (RM): ') + value('cf-budget'));
        if (notes) message.push('', notes);
        // Keep the customer's contact fields out of links to other sites.
        const url = 'https://wa.me/60183570998?text=' + encodeURIComponent(message.join('\n'));
        quoteChat.href = url;
        if (files.value !== selectedFile) {
            selectedFile = files.value;
            chosenDuringLoad = '';
            includeFile.checked = false;
        }
        fileChoice.hidden = !selectedFile || !validFileLink(selectedFile);
        if (fileChoice.hidden) includeFile.checked = false;
    }
    referenceBox.querySelector('button').addEventListener('click', () => {
        clearReference();
        updateQuoteUrl();
        updateDraft();
        service.focus();
    });
    if (language) {
        language.hidden = false;
        renderLanguage();
        language.addEventListener('click', () => {
            const untouchedExample = example && brief.value === exampleText();
            ms = !ms;
            if (untouchedExample) brief.value = exampleText();
            if (!referenceBox.hidden) {
                const old = initialBrief;
                initialBrief = projectIntro();
                brief.value = brief.value.replace(old, () => initialBrief);
            }
            renderLanguage();
            updateQuoteUrl();
            updateDraft();
        });
    }
    service.addEventListener('change', updateDraft);
    form.addEventListener('input', () => {
        formSuccess.hidden = true;
        formError.hidden = true;
        updateDraft();
    });
    form.addEventListener('reset', () => {
        chosenDuringLoad = '';
        includeFile.checked = false;
        if (!referenceBox.hidden) clearReference();
        clearExample();
        if (notice) notice.textContent = '';
        sizes.clear();
        currentSize = undefined;
        queueMicrotask(() => {
            updateQuoteUrl();
            updateDraft();
        });
    });
    // Browsers may restore form fields without firing input or change events.
    function refreshQuote() {
        updateMinimumDate();
        updateDraft();
    }
    window.addEventListener('pageshow', event => {
        // A visitor can tick the box before a slow image finishes loading.
        // Never restore consent from a previous visit or for a different file.
        if (event.persisted || !chosenDuringLoad || chosenDuringLoad !== files.value) includeFile.checked = false;
        chosenDuringLoad = '';
        refreshQuote();
    });
    date.addEventListener('focus', updateMinimumDate);
    quoteChat.addEventListener('click', event => {
        refreshQuote();
        if (!date.reportValidity() || (includeFile.checked && !files.reportValidity())) {
            event.preventDefault();
            event.stopImmediatePropagation();
        } else if (includeFile.checked && !fileChoice.hidden && files.value) {
            // Keep private sharing links out of the page and its tracked anchors.
            event.preventDefault();
            const draft = quoteChat.href + encodeURIComponent((ms ? '\n\nFail projek: ' : '\n\nProject files: ') + files.value);
            window.open(draft, '_blank', 'noopener,noreferrer');
        }
    });
    form.addEventListener('submit', event => {
        refreshQuote();
        if (!form.reportValidity()) event.preventDefault();
    });
    refreshQuote();
}

/* ---- Phone click tracking -------------------------------- */
// A phone click is an intent, not a confirmed enquiry or a completed call.
document.querySelectorAll('a[href="tel:+60183570998"]').forEach(link => {
    link.addEventListener('click', event => {
        if (event.defaultPrevented || !event.isTrusted || typeof window.gtag !== 'function') return;
        const placement = link.closest('footer') ? 'footer' : link.classList.contains('call-now') ? 'call_now' : 'content';
        window.gtag('event', 'phone_click', {
            placement,
            language: document.documentElement.lang === 'ms' ? 'ms' : 'en'
        });
    });
});

/* ---- WhatsApp conversion tracking ------------------------ */
document.querySelectorAll('a[href*="wa.me/60183570998"]').forEach(link => {
    link.addEventListener('click', () => {
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'conversion', {
                send_to: 'AW-18476545759/6DdaCP7gvY0dEN_tpupE'
            });
        }
    });
});

/* ---- Contact form ---------------------------------------- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');

if (contactForm) {
    const submitBtn = contactForm.querySelector('.form-submit');
    const spamCheck = document.getElementById('quote-check');
    const receipt = document.getElementById('enquiry-number');
    // Compare only the previous attempt in memory. Never write the brief to browser storage.
    let enquiryId, previousId, lastAttempt;
    function createEnquiryId() {
        const values = window.crypto.getRandomValues(new Uint16Array(3));
        return 'PE-' + Array.from(values, n => n.toString(16).padStart(4, '0')).join('-').toUpperCase();
    }
    contactForm.addEventListener('submit', async (e) => {
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (submitBtn.disabled || spamCheck?.value) return;
        formSuccess.hidden = true;
        formError.hidden   = true;

        const originalText = submitBtn.innerHTML;
        const controls = [...(contactForm.elements || [submitBtn])].filter(field => !field.disabled);

        // Use the HTML form's workflow for both native and JavaScript submissions.
        let success = false;
        try {
            const data = new FormData(contactForm);
            const malay = document.documentElement?.lang === 'ms';
            const attempt = JSON.stringify(['service','reference','date','venue','size','budget',
                'message','files','name','company','email','phone'].map(key => data.get(key)));
            if (!enquiryId || lastAttempt !== attempt) {
                previousId = enquiryId;
                enquiryId = createEnquiryId();
                lastAttempt = attempt;
            }
            data.append('enquiry_id', enquiryId);
            if (previousId) data.append('previous_enquiry_id', previousId);
            data.append('language', malay ? 'Bahasa Melayu' : 'English');
            const attribution = window.quoteAttribution?.();
            for (const key of ['source', 'landing_page', 'enquiry_from']) {
                if (attribution?.[key]) data.append(key, attribution[key]);
            }
            if (data.get('files') === '') data.delete('files');
            data.append('_replyto', data.get('email'));
            const service = contactForm.elements?.namedItem?.('service')?.selectedOptions[0]?.textContent || data.get('service');
            const title = malay ? 'Pertanyaan baharu' : 'New Enquiry';
            data.append('_subject', `[${enquiryId}] ${title} — ${service || 'Pro Event'}`);
            // Disabled controls are excluded from FormData. Lock only after capturing the request.
            controls.forEach(field => { field.disabled = true; });
            contactForm.ariaBusy = 'true';
            submitBtn.textContent = document.documentElement?.lang === 'ms' ? 'Menghantar…' : 'Sending…';
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: data,
                signal: window.AbortSignal?.timeout?.(30000),
                headers: { Accept: 'application/json' }
            });
            success = res.ok;
        } catch (err) {
            success = false;
        } finally {
            controls.forEach(field => { field.disabled = false; });
            contactForm.ariaBusy = 'false';
            submitBtn.innerHTML = originalText;
        }

        if (success) {
            if (receipt) receipt.textContent = enquiryId;
            enquiryId = previousId = lastAttempt = undefined;
            formSuccess.hidden = false;
            contactForm.reset();
            // Record an enquiry conversion only after Formspree accepts the submission.
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'conversion', {
                    send_to: 'AW-18476545759/YR5DCIv0x40dEN_tpupE'
                });
            }
        } else {
            formError.hidden = false;
        }
        const feedback = success ? formSuccess : formError;
        feedback.scrollIntoView?.({ block: 'nearest' });
    });
}
