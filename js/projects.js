// The homepage and portfolio share one set of project descriptions and galleries.
(() => {
    const details = {
        playground: {
            type: 'Exhibition booth',
            service: 'Booth Design & Fabrication',
            action: 'Quote a booth like this',
            reference: 'The Playground KK booth (6 × 3 m)',
            description: 'We fitted a property model, a walk-in photo frame and a coffee cart into a 6 × 3 m stand. The open front gave visitors room to stop for a photo or talk to the sales team.',
            images: [
                ['playground-side.jpg', 'Side view of the property model, illuminated floor and frame'],
                ['coffee-cart.jpg', 'Coffee cart and lightbox at the end of the stand']
            ]
        },
        kitkat: {
            type: 'Installation only',
            service: 'Booth Installation Only',
            action: 'Get an installation quote',
            reference: 'KitKat F1 booth (installation only)',
            description: 'Our crew installed the KitKat F1 booth on site. The brand’s appointed agency designed, fabricated and supplied the booth.',
            images: []
        },
        maxis: {
            type: 'Brand activation',
            service: 'Event Management',
            action: 'Plan a similar activation',
            reference: 'Maxis Kaamatan at KDCA',
            description: 'At KDCA, two illuminated entrances framed the Maxis LED screen for Kaamatan 2026. Our team also installed the backdrop in the seating area and the roadside banner.',
            images: [
                ['maxis-kaamatan.jpg', 'The activation seen from the front at night'],
                ['maxis-entrance.jpg', 'Detail of the lighting at one entrance to the Maxis activation'],
                ['maxis-seating.jpg', 'Maxis Kaamatan backdrop behind the tables and chairs in the seating area'],
                ['maxis-roadside.jpg', 'Green Maxis Kaamatan banner along the roadside at KDCA']
            ]
        },
        market: {
            type: 'Event production',
            service: 'Event Management',
            action: 'Plan a similar event',
            reference: 'The Playground KK Christmas Market',
            description: 'We coordinated registration, vendors, workshops and live music for a two-day market. Our crew installed 100 street banners along five roads in Kota Kinabalu. The market recorded 850 visits.',
            images: [
                ['market-music.jpg', 'Musicians playing under the marquee lights'],
                ['street-bunting.webp', 'Christmas Market street banner on Jalan Kemajuan']
            ]
        },
        hla: {
            type: 'Retail roadshow',
            service: 'Event Management',
            action: 'Plan a similar roadshow',
            reference: 'HLA Roadshow Sabah',
            description: 'Freestanding HLA letters marked the front of this pop-up shop in a Sabah shopping centre. The layout paired clothing rails with two curtained fitting rooms.',
            images: [
                ['hla-fitting-rooms.jpg', 'Two curtained fitting rooms beside the white partition at the HLA roadshow']
            ]
        },
        'cortina-watch': {
            type: 'Illuminated signage',
            service: 'Printing & Branding Solutions',
            action: 'Get a signage quote',
            reference: 'Cortina Watch',
            description: 'Illuminated BREITLING letters stood on the circular bar, with the Cortina Watch and Breitling logos on the glass behind it.',
            images: []
        },
        'micf-2025': {
            type: 'Entrance arch',
            service: 'Event Carpentry & Custom Fabrication',
            action: 'Get an arch quote',
            reference: 'Malaysian International Cocoa Fair 2025 entrance arch',
            description: 'Cocoa pods and tropical foliage framed the walkway under the golden MICF 2025 arch.',
            images: []
        },
        'maxis-2025': {
            type: 'Outdoor booth',
            service: 'Booth Design & Fabrication',
            action: 'Get a booth quote',
            reference: 'Maxis Kaamatan 2025 outdoor booth',
            description: 'Green Maxis flags marked the roadside booth. A geometric pattern ran along the canopy and down the corner posts.',
            images: []
        },
        'jelajah-sme-2026': {
            type: 'Wood fabrication',
            layout: 'portrait',
            service: 'Event Carpentry & Custom Fabrication',
            action: 'Get a fabrication quote',
            reference: 'Jelajah SME 2026 (wood fabrication)',
            description: 'Our team handled wood fabrication for Jelajah SME 2026. Red and blue arches marked the Produk SME Lokal displays.',
            images: []
        },
        'risda-2026': {
            type: 'Convention stage',
            service: 'AV, Lighting & Stage Production',
            action: 'Get a stage quote',
            reference: 'Konvensyen Pekebun Kecil 2026 – RISDA',
            description: 'Blue lights framed the stage at RISDA’s Sabah convention. Two side screens mirrored the artwork on the main screen.',
            images: []
        },
        'maxis-christmas-2026': {
            type: 'Festive display',
            layout: 'portrait',
            service: 'Event Decoration',
            action: 'Get a display quote',
            reference: 'Christmas Tree – Maxis Sabah 2026',
            description: 'A golden bow lit up the front of the tree. On the other side, Santa climbed towards the Maxis logo at the top.',
            images: [
                ['maxis-christmas-detail.jpg', 'Close view of the illuminated Maxis logo, golden bow and reindeer ornaments'],
                ['maxis-christmas-santa.jpg', 'Santa climbing the back of the tree above a red and white canopy']
            ]
        },
        'playground-christmas-tree': {
            type: 'Festive display',
            layout: 'portrait',
            service: 'Event Decoration',
            action: 'Get a display quote',
            reference: 'Christmas Tree – The Playground Sales Gallery Sabah',
            description: 'Warm white lights spiralled up the iridescent tree to a gold star.',
            images: []
        }
    };

    const cards = [...document.querySelectorAll('.work-card')];
    const filters = document.querySelector('.filters');
    const viewer = document.querySelector('.viewer');
    if (filters) {
        filters.hidden = false;
        const buttons = filters.querySelectorAll('button');
        buttons.forEach(button => button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
            cards.forEach(card => {
                card.hidden = filter !== 'all' && card.dataset.category !== filter;
            });
        }));
    }
    if (!viewer?.showModal) return;

    const photo = viewer.querySelector('.viewer-image');
    const thumbs = viewer.querySelector('.viewer-thumbs');
    const quote = viewer.querySelector('.viewer-quote');
    const study = viewer.querySelector('.viewer-study');
    const chat = viewer.querySelector('.viewer-chat');
    const controls = viewer.querySelector('.controls');
    const copy = viewer.querySelector('.viewer-copy');
    const copyProject = viewer.querySelector('.viewer-copy-project');
    const copyStatus = viewer.querySelector('.viewer-copy-status');
    const link = viewer.querySelector('.viewer-link');
    let copyRequest = 0;
    let current;
    let activeImage = 0;
    const motion = window.matchMedia?.('(prefers-reduced-motion: no-preference)');
    let photoMotion;
    let summaryMotion;
    motion?.addEventListener('change', () => {
        photoMotion?.cancel();
        summaryMotion?.cancel();
    });

    // Keep existing project IDs for covers and filename fragments for other photos.
    function photoHash(card, index) {
        return '#' + (index === 0 ? card.id : details[card.id].images[index - 1][0].replace(/\.[^.]+$/, ''));
    }

    function selectImage(index, projectDirection = 0) {
        const buttons = [...thumbs.children];
        const direction = projectDirection || Math.sign(index - activeImage);
        const previous = photo.src;
        activeImage = (index + buttons.length) % buttons.length;
        const source = buttons[activeImage].querySelector('img');
        photo.src = source.src;
        photo.alt = source.alt;
        if (viewer.open && motion?.matches && photo.animate && previous !== source.src) {
            // Start on the incoming photo, even on a slow connection or a rapid swipe.
            photoMotion?.cancel();
            const reveal = () => {
                if (!motion.matches || !viewer.open || photo.src !== source.src) return;
                photoMotion = photo.animate([
                    { transform:'translateX(' + (direction * 7) + '%) scale(.96)', opacity:.15 },
                    { transform:'none', opacity:1 }
                ], { duration:460, easing:'cubic-bezier(.18,.76,.22,1)' });
            };
            if (photo.complete) reveal();
            else photo.addEventListener('load', reveal, { once:true });
        }
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === activeImage)));
        const hash = photoHash(current, activeImage);
        if (location.hash !== hash) history.replaceState(history.state, '', hash);
        if (copy) {
            ++copyRequest;
            copyStatus.textContent = '';
            link.value = '';
            link.hidden = true;
        }
    }

    function showProject(card, index = 0, direction = 1) {
        current = card;
        const project = details[card.id];
        viewer.setAttribute('data-layout', project.layout || 'landscape');
        const cover = card.querySelector('img');
        const images = [[cover.src, cover.alt], ...project.images.map(([file, alt]) => ['images/projects/' + file, alt])];
        thumbs.hidden = images.length === 1;
        thumbs.replaceChildren(...images.map(([src, alt], i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', 'View image ' + (i + 1) + ' of ' + images.length + ' — ' + alt);
            const image = document.createElement('img');
            image.src = src;
            image.alt = alt;
            button.append(image);
            button.addEventListener('click', () => selectImage(i));
            return button;
        }));
        selectImage(index, direction);
        viewer.querySelector('.eyebrow').textContent = project.type;
        viewer.querySelector('h2').textContent = card.querySelector('h3').textContent;
        viewer.querySelector('.viewer-description').textContent = project.description;
        study.hidden = !card.dataset.study;
        if (card.dataset.study) study.href = card.dataset.study;
        quote.querySelector('span').textContent = project.action;
        quote.href = 'contact?' + new URLSearchParams({ project:project.reference, service:project.service });
        const message = 'Hi Pro Event, could you quote for a project similar to ' + project.reference + '?';
        chat.href = 'https://wa.me/60183570998?text=' + encodeURIComponent(message);
        controls.hidden = !cards.some(item => !item.hidden && item !== card);
        if (!viewer.open) viewer.showModal();
        else if (motion?.matches && photo.animate) {
            summaryMotion?.cancel();
            summaryMotion = viewer.querySelector('.viewer-summary').animate([
                { transform:'translateY(18px)', opacity:.2 },
                { transform:'none', opacity:1 }
            ], { duration:380, easing:'ease-out' });
        }
        viewer.scrollTop = 0;
    }
    function step(direction) {
        const group = cards.filter(item => !item.hidden);
        showProject(group[(group.indexOf(current) + direction + group.length) % group.length], 0, direction);
    }

    const photoLinks = new Map();
    cards.forEach(card => {
        for (let i = 0; i <= details[card.id].images.length; i++) {
            photoLinks.set(photoHash(card, i), { card, index:i });
        }
        const opener = card.querySelector('.project-link');
        opener.href = photoHash(card, 0);
        opener.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const index = event.target.closest('.companion-photo') ? 1 : 0;
            // One history entry per visit, even when browsing several projects.
            history.pushState({ projectViewer:true }, '', photoHash(card, index));
            showProject(card, index);
        });
    });

    function selectLink(url) {
        link.value = url;
        link.hidden = false;
        link.focus();
        link.select();
    }

    // Build links from the selected project, never from campaign or private query parameters.
    // Keep the current origin and preview directory so unpublished links stay local.
    async function copyLink(project) {
        const request = ++copyRequest;
        const button = project ? copyProject : copy;
        const destination = project ? current.dataset.study || 'share/' + current.id
            : 'portfolio' + photoHash(current, activeImage);
        const target = new URL(destination, location.href);
        target.username = target.password = '';
        const url = target.href;
        link.setAttribute('aria-label', project ? 'Link to this project' : 'Link to this photo');
        link.hidden = true;
        copyStatus.textContent = '';
        let copied = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(url);
                copied = true;
            } else {
                // HTTP previews may only support copying selected text.
                selectLink(url);
                copied = document.execCommand?.('copy');
            }
        } catch {
            // Leave the URL available for manual copying when access is denied.
        }
        if (!viewer.open || request !== copyRequest) return;
        if (copied) {
            if (!link.hidden) button.focus();
            link.hidden = true;
            copyStatus.textContent = project ? 'Project link copied' : 'Photo link copied';
        } else {
            selectLink(url);
            copyStatus.textContent = 'Select and copy the link below.';
        }
    }
    copy?.addEventListener('click', () => copyLink(false));
    copyProject?.addEventListener('click', () => copyLink(true));

    viewer.querySelector('.close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
        // Native Escape and the close button both reach here. Back already changed the URL.
        if (viewer.open || !photoLinks.has(location.hash)) return;
        if (history.state?.projectViewer) {
            history.back();
        } else {
            // A direct link has no guaranteed previous entry on this site.
            const url = new URL(location.href);
            url.hash = filters ? '' : 'portfolio';
            history.replaceState(history.state, '', url);
            if (!filters) document.getElementById('portfolio').scrollIntoView();
        }
    });
    viewer.addEventListener('keydown', event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        if (event.target === link || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const direction = event.key === 'ArrowLeft' ? -1 : 1;
        if (thumbs.contains(event.target)) {
            selectImage(activeImage + direction);
            thumbs.children[activeImage].focus();
        } else if (controls.hidden) {
            selectImage(activeImage + direction);
        } else {
            step(direction);
        }
    });
    viewer.querySelector('.previous').addEventListener('click', () => step(-1));
    viewer.querySelector('.next').addEventListener('click', () => step(1));
    let start;
    photo.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive:true });
    photo.addEventListener('touchend', event => {
        if (!start) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2) {
            selectImage(activeImage + (dx < 0 ? 1 : -1));
        }
        start = null;
    });

    function openLinkedProject() {
        const match = photoLinks.get(location.hash);
        if (!match) {
            if (viewer.open) viewer.close();
            return;
        }
        const { card, index } = match;
        if (viewer.open && current === card && activeImage === index) return;
        if (card.hidden) filters.querySelector('[data-filter="all"]').click();
        showProject(card, index);
    }
    window.addEventListener('popstate', openLinkedProject);
    window.addEventListener('hashchange', openLinkedProject);
    openLinkedProject();
})();
