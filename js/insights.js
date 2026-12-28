// Optional conveniences. The article, examples and enquiry links work without JS.
(() => {
    const ms = document.documentElement.lang === 'ms';
    const brief = document.querySelector('.guide-brief');
    const copy = brief.querySelector('button');
    const note = brief.querySelector('[role="status"]');
    const example = brief.querySelector('p');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(example.innerText);
            note.textContent = ms ? 'Contoh disalin.' : 'Example copied.';
        } catch {
            // A phone on the local HTTP preview may require manual copy.
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(example);
            selection.removeAllRanges();
            selection.addRange(range);
            note.textContent = ms ? 'Pilih Salin pada teks yang dipilih.' : 'Use Copy on the selected text.';
        }
    });

    const planner = document.querySelector('.cost-planner');
    if (!planner) return;
    const amounts = [...planner.querySelectorAll('input')];
    const result = planner.querySelector('output');
    const money = new Intl.NumberFormat(ms ? 'ms-MY' : 'en-MY', {
        minimumFractionDigits:2, maximumFractionDigits:2
    });
    function update() {
        let sen = 0;
        let pending = 0;
        let invalid = false;
        for (const field of amounts) {
            const value = field.value === '' ? 0 : Math.round(field.valueAsNumber * 100);
            const valid = field.validity.valid && Number.isSafeInteger(value);
            field.setAttribute('aria-invalid', String(!valid));
            if (!valid) invalid = true;
            else if (!field.value) pending++;
            else sen += value;
        }
        if (invalid || !Number.isSafeInteger(sen)) {
            result.textContent = ms ? 'Semak amaun. Gunakan nilai positif dengan maksimum dua tempat perpuluhan.'
                : 'Check the amounts. Use zero or more, with up to two decimal places.';
            return;
        }
        const subtotal = (ms ? 'Jumlah' : 'Subtotal') + ' RM ' + money.format(sen / 100);
        result.textContent = subtotal + (pending ? ' · ' + pending + (ms ? ' belum diisi' : ' blank') : '');
    }
    planner.addEventListener('input', update);
    planner.querySelector('button').addEventListener('click', () => {
        amounts.forEach(field => { field.value = ''; });
        update();
        amounts[0].focus();
    });
    window.addEventListener('pageshow', update);
    update();
    planner.hidden = false;
    document.querySelector('.budget-jump').hidden = false;
})();
