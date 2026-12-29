const main = document.querySelector('main');
const originalPicker = main.querySelector('#election-year');
const standaloneDeck = originalPicker || main.querySelector('[data-word-list]');
const currentPage = new URL(location.href);
const roomURL = new URL('index.html', currentPage);

async function readPage(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Deck page is unavailable.');
    // A template keeps all images and scripts inert while reading card data.
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    return template.content;
}

function readCards(page) {
    const notes = new Map(Array.from(page.querySelectorAll('section[data-card-year]'),
        section => [section.dataset.cardYear, section]));
    const cards = Array.from(page.querySelectorAll('#election-year option'), option => ({
        key: option.value,
        label: option.textContent.trim(),
        image: option.dataset.image,
        alt: option.dataset.alt,
        note: notes.get(option.value)
    }));
    if (!cards.length) throw new Error('This deck has no cards.');
    return cards;
}

function readWords(page) {
    const cards = Array.from(page.querySelectorAll('[data-word-list] > div'), entry => ({
        key: entry.id,
        label: entry.querySelector('dt').textContent.trim(),
        definition: entry.querySelector('dd').textContent.trim()
    }));
    if (!cards.length) throw new Error('This deck has no words.');
    return cards;
}

function listenForSwipe(card, step) {
    let start = null;
    card.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) {
            start = null;
            return;
        }
        start = {id: event.pointerId, x: event.clientX, y: event.clientY};
        card.setPointerCapture(event.pointerId);
    });
    card.addEventListener('pointerup', event => {
        if (!start || start.id !== event.pointerId) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        start = null;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    card.addEventListener('lostpointercapture', () => { start = null; });
    card.addEventListener('pointercancel', () => { start = null; });
    card.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
    });
}

async function startRoom() {
    const catalogue = standaloneDeck ? await readPage(roomURL) : document;
    const room = catalogue.querySelector('#study-workspace').content.firstElementChild.cloneNode(true);
    const panelTemplate = catalogue.querySelector('#study-panel');
    const chooser = room.querySelector('.study-chooser');
    const list = room.querySelector('.study-deck-list');
    const grid = room.querySelector('.study-grid');
    const openAll = room.querySelector('.study-open-all');
    const status = room.querySelector('.study-status');
    const decks = new Map();
    const open = new Map();
    const remembered = new Map();
    let lastUsed = null;
    let initialDeck = null;

    for (const tile of catalogue.querySelectorAll('.lr-decks a.lr-tile')) {
        const url = new URL(tile.getAttribute('href'), roomURL);
        if (url.origin !== location.origin) continue;
        const id = url.pathname.split('/').pop().replace(/\.html$/, '');
        const name = tile.querySelector('h2, h3').textContent.trim();
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'study-choice';
        button.setAttribute('aria-label', name);
        button.setAttribute('aria-pressed', 'false');
        const cover = tile.querySelector('img').cloneNode(false);
        cover.src = new URL(cover.getAttribute('src'), roomURL).href;
        const label = document.createElement('span');
        label.className = 'study-choice-text';
        label.textContent = name;
        const description = document.createElement('span');
        description.className = 'study-choice-desc';
        description.textContent = tile.querySelector('p')?.textContent || '';
        label.append(description);
        const action = tile.querySelector('.lr-open');
        if (action) label.append(action.cloneNode(true));
        const mark = document.createElement('span');
        mark.className = 'study-choice-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '+';
        button.append(cover, label, mark);
        list.append(button);
        const deck = {id, name, url, button, mark, data: null, unit: tile.dataset.cardUnit || 'year', embedded: tile.hasAttribute('data-quiz') || tile.hasAttribute('data-president-reader'), presidentReader: tile.hasAttribute('data-president-reader')};
        if (standaloneDeck && url.pathname === currentPage.pathname) {
            initialDeck = id;
            deck.data = Promise.resolve(deck.unit === 'word' ? readWords(main) : readCards(main));
        }
        decks.set(id, deck);
        button.addEventListener('click', () => {
            if (open.has(id)) closeDeck(id);
            else openDeck(id, remembered.get(id) || (deck.unit === 'year' ? activeYear() : null));
            updateSelection();
            saveAddress();
        });
    }
    if (!decks.size || (standaloneDeck && !initialDeck)) throw new Error('The deck list is unavailable.');

    const longList = decks.size > 6;
    chooser.querySelector('summary').hidden = !longList;
    chooser.classList.toggle('is-long', longList);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            const panel = open.get(entry.target.dataset.deck);
            if (panel?.element === entry.target) loadPanel(panel);
        }
    }, {rootMargin: '400px'}) : null;

    function activeYear() {
        const last = open.get(lastUsed);
        return (last?.deck.unit === 'year' ? last?.key : null)
            || Array.from(open.values()).find(panel => panel.deck.unit === 'year' && panel.key)?.key;
    }

    function saveAddress() {
        const entries = Array.from(open, ([id, panel]) => id + (panel.key ? ':' + panel.key : ''));
        const hash = open.size === 1 && open.has(initialDeck) && open.get(initialDeck).key
            ? open.get(initialDeck).key
            : 'decks=' + entries.join(',');
        if (location.hash.slice(1) !== hash) history.replaceState(null, '', '#' + hash);
    }

    function updateSelection() {
        room.classList.toggle('is-empty', !open.size);
        openAll.hidden = open.size === decks.size;
        chooser.querySelector('.study-selection-count').textContent = '(' + open.size + ' open)';
        for (const [id, deck] of decks) {
            deck.button.setAttribute('aria-pressed', String(open.has(id)));
            deck.mark.textContent = open.has(id) ? '✓' : '+';
        }
        updateMatchButtons();
    }

    function updateMatchButtons() {
        const years = new Set(Array.from(open.values()).filter(panel => panel.deck.unit === 'year').map(panel => panel.key).filter(Boolean));
        for (const panel of open.values()) {
            if (panel.deck.embedded) continue;
            panel.match.hidden = panel.deck.unit !== 'year' || !panel.cards || years.size < 2;
            if (!panel.match.hidden) panel.match.textContent = 'Match other decks to ' + panel.key;
        }
    }

    function closeDeck(id) {
        const panel = open.get(id);
        if (panel.key) remembered.set(id, panel.key);
        observer?.unobserve(panel.element);
        panel.element.remove();
        open.delete(id);
        if (lastUsed === id) lastUsed = null;
    }

    function openDeck(id, key) {
        const deck = decks.get(id);
        if (!deck || open.has(id)) return;
        const element = panelTemplate.content.firstElementChild.cloneNode(true);
        element.dataset.deck = id;
        const title = element.querySelector('h2');
        title.id = 'study-' + id;
        title.textContent = deck.name;
        element.setAttribute('aria-labelledby', title.id);
        const closeButton = element.querySelector('.study-close');
        closeButton.setAttribute('aria-label', 'Close ' + deck.name);
        closeButton.addEventListener('click', () => {
            closeDeck(id);
            updateSelection();
            saveAddress();
            if (longList) chooser.open = true;
            deck.button.focus();
        });
        if (deck.embedded) {
            const frame = document.createElement('iframe');
            frame.className = deck.presidentReader ? 'study-president-frame' : 'study-quiz-frame';
            if (deck.presidentReader) {
                frame.addEventListener('load', () => {
                    const body = frame.contentDocument?.body;
                    if (!body) return;
                    const resize = () => { frame.style.height = Math.ceil(body.getBoundingClientRect().height) + 'px'; };
                    resize();
                    if ('ResizeObserver' in frame.contentWindow) {
                        const observer = new frame.contentWindow.ResizeObserver(resize);
                        observer.observe(body);
                    }
                });
            }
            frame.title = deck.name;
            frame.src = deck.url.href;
            element.querySelector('.study-pending').replaceWith(frame);
            element.querySelector('.study-content').remove();
            open.set(id, {deck, element});
            grid.append(element);
            return;
        }
        const isWordDeck = deck.unit === 'word';
        const wordCard = element.querySelector('.study-word-card');
        const image = element.querySelector('.study-image');
        const panel = {
            deck, element, key, cards: null, image, wordCard,
            picker: element.querySelector('.study-year'), match: element.querySelector('.study-match')
        };
        const pickerLabels = {word: 'Choose a word in ', president: 'Choose a president in ', state: 'Choose a state in ', year: 'Jump to year in '};
        panel.picker.setAttribute('aria-label', pickerLabels[deck.unit] + deck.name);
        if (isWordDeck) {
            panel.wordCount = document.createElement('span');
            panel.wordCount.className = 'study-word-count';
            panel.wordCount.setAttribute('aria-hidden', 'true');
            closeButton.before(panel.wordCount);
            wordCard.hidden = false;
            image.closest('figure').hidden = true;
            element.querySelector('.study-tools').hidden = true;
        }
        panel.picker.addEventListener('change', () => turnTo(panel, panel.picker.selectedIndex));
        const step = delta => turnTo(panel, panel.picker.selectedIndex + delta);
        for (const [selector, delta, label] of [['.study-prev', -1, 'Previous'], ['.study-next', 1, 'Next']]) {
            const button = element.querySelector(selector);
            button.setAttribute('aria-label', label + ' card in ' + deck.name);
            button.addEventListener('click', () => step(delta));
        }
        listenForSwipe(isWordDeck ? wordCard : image, step);
        const shortcut = element.querySelector('.study-lincoln');
        const lincolnKey = deck.unit === 'president' ? 'abraham-lincoln' : '1860';
        shortcut?.addEventListener('click', () => {
            const index = panel.cards?.findIndex(card => card.key === lincolnKey);
            if (index >= 0) turnTo(panel, index);
        });
        panel.match.addEventListener('click', () => matchOthers(panel));
        element.querySelector('.study-retry').addEventListener('click', () => loadPanel(panel));
        open.set(id, panel);
        grid.append(element);
        if (observer) observer.observe(element);
        else loadPanel(panel);
    }

    async function loadPanel(panel) {
        const {deck, element} = panel;
        const pending = element.querySelector('.study-pending');
        const retry = pending.querySelector('button');
        retry.hidden = true;
        pending.querySelector('p').textContent = 'Loading cards…';
        try {
            if (!deck.data) {
                deck.data = readPage(deck.url).then(deck.unit === 'word' ? readWords : readCards).catch(error => {
                    deck.data = null;
                    throw error;
                });
            }
            const cards = await deck.data;
            if (open.get(deck.id) !== panel) return;
            panel.cards = cards;
            const shortcut = element.querySelector('.study-lincoln');
            if (shortcut) shortcut.hidden = !cards.some(card => card.key === (deck.unit === 'president' ? 'abraham-lincoln' : '1860'));
            panel.picker.replaceChildren(...cards.map(card => new Option(card.label, card.key)));
            const index = cards.findIndex(card => card.key === panel.key);
            drawCard(panel, Math.max(0, index));
            pending.hidden = true;
            element.querySelector('.study-content').hidden = false;
            updateMatchButtons();
        } catch {
            if (open.get(deck.id) !== panel) return;
            pending.querySelector('p').textContent = 'This deck couldn’t load.';
            retry.hidden = false;
        }
    }

    function drawCard(panel, index) {
        const {deck, element, cards} = panel;
        const card = cards[index];
        panel.key = card.key;
        remembered.set(deck.id, card.key);
        panel.picker.selectedIndex = index;
        element.querySelector('.study-prev').disabled = index === 0;
        element.querySelector('.study-next').disabled = index === cards.length - 1;
        element.querySelector('.study-card-status').textContent = card.label + ', card ' + (index + 1) + ' of ' + cards.length;
        if (deck.unit === 'word') {
            panel.wordCount.textContent = `${index + 1} / ${cards.length}`;
            panel.wordCard.querySelector('h3').textContent = card.label;
            panel.wordCard.querySelector('p').textContent = card.definition;
            return;
        }
        const imageURL = new URL(card.image, deck.url).href;
        panel.image.alt = card.alt || card.label;
        panel.image.src = imageURL;
        element.querySelector('.study-full').href = imageURL;
        element.querySelector('.study-text').hidden = !card.note;
        if (card.note) {
            const note = card.note.cloneNode(true);
            note.hidden = false;
            const heading = note.querySelector('h2');
            if (heading) {
                heading.id = deck.id + '-year-' + card.key;
                note.setAttribute('aria-labelledby', heading.id);
            }
            element.querySelector('.lr-transcript').replaceChildren(note);
        }
    }

    function turnTo(panel, index) {
        if (!panel.cards?.[index] || panel.cards[index].key === panel.key) return;
        drawCard(panel, index);
        lastUsed = panel.deck.id;
        updateMatchButtons();
        saveAddress();
    }

    function matchOthers(source) {
        const skipped = [];
        for (const panel of open.values()) {
            if (panel.deck.embedded || panel.deck.unit !== 'year' || panel === source || panel.key === source.key) continue;
            if (!panel.cards) {
                panel.key = source.key;
                continue;
            }
            const index = panel.cards.findIndex(card => card.key === source.key);
            if (index >= 0) drawCard(panel, index);
            else skipped.push(panel.deck.name);
        }
        lastUsed = source.deck.id;
        updateMatchButtons();
        saveAddress();
        status.textContent = skipped.length ? 'No card for ' + source.key + ' in ' + skipped.join(', ') + '.'
            : 'Open decks matched to ' + source.key + '.';
        source.image.focus({preventScroll: true});
    }

    function restoreAddress() {
        for (const id of Array.from(open.keys())) closeDeck(id);
        const hash = location.hash.slice(1);
        if (hash.startsWith('decks=')) {
            for (const entry of hash.slice(6).split(',')) {
                const [id, key] = entry.split(':');
                if (decks.has(id)) openDeck(id, key);
            }
        } else if (initialDeck || /^\d{4}$/.test(hash)) {
            const key = (initialDeck && /^[a-z0-9][a-z0-9-]*$/i.test(hash)) || /^\d{4}$/.test(hash) ? hash : null;
            openDeck(initialDeck || decks.keys().next().value, key);
        }
        chooser.open = !longList || !open.size;
        updateSelection();
    }

    openAll.addEventListener('click', () => {
        const year = activeYear();
        for (const [id, deck] of decks) openDeck(id, remembered.get(id) || (deck.unit === 'year' ? year : null));
        if (longList) chooser.open = false;
        updateSelection();
        saveAddress();
        grid.querySelector('.study-close')?.focus({preventScroll: true});
    });

    main.replaceChildren(room);
    restoreAddress();
    window.addEventListener('hashchange', restoreAddress);
}

startRoom().catch(() => {
    // Standalone decks still work if the catalogue cannot be fetched.
    if (originalPicker && main.contains(originalPicker)) import('./reader.js');
});
