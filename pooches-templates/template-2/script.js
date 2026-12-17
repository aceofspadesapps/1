window.toggleReviewMode = function() {
    if (document.body.classList.contains('review-mode')) {
        document.body.classList.remove('review-mode');
        try { localStorage.removeItem('reviewMode'); } catch(err) {}
        alert('Review Mode Locked.');
        return;
    }

    const password = prompt('Enter Admin Password to Unlock Review Mode:');
    if (password === '1') {
        document.body.classList.add('review-mode');
        try { localStorage.setItem('reviewMode', 'true'); } catch(err) {}
        alert('Review Mode Unlocked! Section numbers are now visible.');
    } else if (password !== null) {
        alert('Incorrect Password.');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.toggle('nav-open');
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => nav.classList.remove('nav-open'));
        });

        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('nav-open');
            }
        });
    }

    // Set default callback date & wire SMS form
    const dateInput = document.getElementById('cb-date');
    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    const form = document.getElementById('callback-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cb-name').value;
            const phone = document.getElementById('cb-phone').value;
            const date = document.getElementById('cb-date').value;
            const time = document.getElementById('cb-time').value;

            const message = encodeURIComponent(`Hi! My name is ${name}. I'd like to book/discuss a walk on ${date} around ${time}. My phone number is ${phone}.`);
            const targetPhoneNumber = "07123456789";

            window.location.href = `sms:${targetPhoneNumber}?body=${message}`;
        });
    }

    try {
        if (localStorage.getItem('reviewMode') === 'true') {
            document.body.classList.add('review-mode');
        }
    } catch(err) {}

    // === TEMPLATE SWITCHER BAR (Delete this block when going live) ===
    initTemplateSwitcher(2);
});

function initTemplateSwitcher(currentTemplate) {
    const themes = [
        {
            id: 'original',
            name: 'Original Sage & Mustard',
            group: 'sage',
            vars: {
                '--primary': '#354f52',
                '--primary-light': '#52796f',
                '--accent': '#dda15e',
                '--accent-hover': '#bc6c25',
                '--bg-light': '#f4f6f4',
                '--bg-warm': '#fbfaf7',
                '--border': '#ccd5ae',
                '--text-dark': '#2f3e46'
            },
            btnText: '#2f3e46'
        },
        {
            id: 'sage-swapped',
            name: 'Sage Buttons (Swapped)',
            group: 'sage',
            vars: {
                '--primary': '#3b5241',
                '--primary-light': '#6d8c73',
                '--accent': '#5f8566',
                '--accent-hover': '#46664c',
                '--bg-light': '#f4f7f3',
                '--bg-warm': '#fafbf8',
                '--border': '#c7d6c3',
                '--text-dark': '#263529'
            },
            btnText: '#ffffff',
            swatchAccent: '#e0b354'
        },
        {
            id: 'olive-dijon',
            name: 'Olive Sage & Dijon',
            group: 'sage',
            vars: {
                '--primary': '#4c6244',
                '--primary-light': '#6c8560',
                '--accent': '#cfa032',
                '--accent-hover': '#a87d1c',
                '--bg-light': '#f6f5ef',
                '--bg-warm': '#faf9f4',
                '--border': '#d4d8c2',
                '--text-dark': '#2b3626'
            },
            btnText: '#232d1f'
        },
        {
            id: 'eucalyptus-honey',
            name: 'Eucalyptus & Honey',
            group: 'sage',
            vars: {
                '--primary': '#47685b',
                '--primary-light': '#73937e',
                '--accent': '#dfb253',
                '--accent-hover': '#bd8f32',
                '--bg-light': '#f2f7f4',
                '--bg-warm': '#f8fbf9',
                '--border': '#c4d6cb',
                '--text-dark': '#24352e'
            },
            btnText: '#24352e'
        },
        {
            id: 'terracotta',
            name: 'Terracotta & Cream',
            group: 'fresh',
            vars: {
                '--primary': '#4a352d',
                '--primary-light': '#7a5547',
                '--accent': '#c86d4b',
                '--accent-hover': '#a65233',
                '--bg-light': '#f8f3ee',
                '--bg-warm': '#fdfaf7',
                '--border': '#e2cfc2',
                '--text-dark': '#362620'
            },
            btnText: '#ffffff'
        },
        {
            id: 'navy-gold',
            name: 'Countryside Navy & Gold',
            group: 'fresh',
            vars: {
                '--primary': '#1f3a52',
                '--primary-light': '#3b5d7a',
                '--accent': '#d9a441',
                '--accent-hover': '#b68326',
                '--bg-light': '#f2f5f8',
                '--bg-warm': '#f8fafc',
                '--border': '#c9d5e0',
                '--text-dark': '#1d2d3a'
            },
            btnText: '#1a2b3c'
        },
        {
            id: 'berry-blush',
            name: 'Berry & Soft Blush',
            group: 'fresh',
            vars: {
                '--primary': '#5e3450',
                '--primary-light': '#875274',
                '--accent': '#d98996',
                '--accent-hover': '#b86674',
                '--bg-light': '#f9f3f5',
                '--bg-warm': '#fdf9fa',
                '--border': '#e3cbd2',
                '--text-dark': '#382030'
            },
            btnText: '#2f1a28'
        },
        {
            id: 'woodland-caramel',
            name: 'Woodland & Caramel',
            group: 'fresh',
            vars: {
                '--primary': '#244235',
                '--primary-light': '#3e6654',
                '--accent': '#c67d43',
                '--accent-hover': '#a15e2a',
                '--bg-light': '#f3f6f4',
                '--bg-warm': '#f9faf8',
                '--border': '#c3d1c9',
                '--text-dark': '#1f332a'
            },
            btnText: '#ffffff'
        }
    ];

    const style = document.createElement('style');
    style.textContent = `
        .template-switcher-pill { display: none !important; }
        .btn:not(.btn-primary):not(.btn-whatsapp):not(.btn-secondary):not(.btn-outline-light):not(.btn-ghost),
        .nav-cta,
        .popular-badge {
            color: var(--btn-text, var(--text-dark)) !important;
        }
        .ts-bar {
            position: fixed;
            bottom: 14px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99999;
            display: flex;
            align-items: center;
            gap: 6px;
            background: rgba(31, 44, 47, 0.96);
            backdrop-filter: blur(10px);
            color: #ffffff;
            padding: 7px 10px;
            border-radius: 999px;
            border: 2px solid #dda15e;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: 0.82rem;
            max-width: calc(100vw - 16px);
        }
        .ts-label {
            font-weight: 700;
            color: #ffe8c8;
            padding: 0 4px 0 6px;
            white-space: nowrap;
        }
        .ts-links {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        .ts-btn {
            text-decoration: none;
            color: #ffffff;
            background: rgba(255, 255, 255, 0.12);
            border: none;
            padding: 6px 11px;
            border-radius: 999px;
            font-family: inherit;
            font-size: inherit;
            font-weight: 700;
            white-space: nowrap;
            cursor: pointer;
            transition: background 0.2s ease, transform 0.15s ease;
        }
        .ts-btn:hover {
            background: rgba(221, 161, 94, 0.35);
            transform: translateY(-1px);
        }
        .ts-btn.ts-active {
            background: #dda15e;
            color: #2f3e46;
        }
        .ts-theme-toggle {
            background: rgba(221, 161, 94, 0.22);
            border: 1px solid rgba(221, 161, 94, 0.7);
            color: #ffe8c8;
        }
        .ts-close {
            background: transparent;
            border: none;
            color: rgba(255, 255, 255, 0.7);
            font-size: 1rem;
            cursor: pointer;
            padding: 2px 6px;
            line-height: 1;
        }
        .ts-close:hover { color: #ffffff; }
        .ts-reopen {
            position: fixed;
            bottom: 14px;
            right: 14px;
            z-index: 99999;
            display: none;
            background: #354f52;
            color: #ffffff;
            border: 2px solid #dda15e;
            border-radius: 999px;
            padding: 9px 15px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
        }
        .ts-panel {
            position: fixed;
            bottom: 68px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99999;
            display: none;
            width: 440px;
            max-width: calc(100vw - 20px);
            background: rgba(31, 44, 47, 0.98);
            backdrop-filter: blur(12px);
            color: #ffffff;
            border: 2px solid #dda15e;
            border-radius: 18px;
            padding: 16px;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .ts-panel.ts-open { display: block; }
        .ts-panel-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            color: #ffe8c8;
        }
        .ts-group-title {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.9px;
            color: rgba(255, 255, 255, 0.6);
            margin: 10px 0 6px;
            font-weight: 700;
        }
        .ts-theme-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 7px;
        }
        .ts-theme-item {
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.14);
            color: #ffffff;
            border-radius: 10px;
            padding: 8px 10px;
            cursor: pointer;
            font-family: inherit;
            font-size: 0.78rem;
            font-weight: 600;
            text-align: left;
            transition: background 0.15s ease, border-color 0.15s ease;
        }
        .ts-theme-item:hover {
            background: rgba(255, 255, 255, 0.16);
        }
        .ts-theme-item.ts-selected {
            border-color: #dda15e;
            background: rgba(221, 161, 94, 0.22);
        }
        .ts-dots {
            display: inline-flex;
            flex-shrink: 0;
        }
        .ts-dot {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            border: 1.5px solid rgba(255, 255, 255, 0.85);
        }
        .ts-dot + .ts-dot { margin-left: -4px; }
        @media (max-width: 640px) {
            .ts-bar {
                padding: 6px 8px;
                gap: 4px;
                font-size: 0.74rem;
            }
            .ts-label { display: none; }
            .ts-btn { padding: 6px 8px; }
            .ts-theme-grid { grid-template-columns: 1fr; }
        }
    `;
    document.head.appendChild(style);

    function applyTheme(themeId) {
        const theme = themes.find(t => t.id === themeId) || themes[0];
        const root = document.documentElement;
        Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
        root.style.setProperty('--btn-text', theme.btnText);
        try { localStorage.setItem('poochesTheme', theme.id); } catch(err) {}
        document.querySelectorAll('.ts-theme-item').forEach(el => {
            el.classList.toggle('ts-selected', el.dataset.theme === theme.id);
        });
    }

    const panel = document.createElement('div');
    panel.className = 'ts-panel';
    const renderButtons = (group) => themes
        .filter(t => t.group === group)
        .map(t => `
            <button type="button" class="ts-theme-item" data-theme="${t.id}">
                <span class="ts-dots">
                    <span class="ts-dot" style="background:${t.vars['--primary']}"></span>
                    <span class="ts-dot" style="background:${t.swatchAccent || t.vars['--accent']}"></span>
                </span>
                <span>${t.name}</span>
            </button>
        `).join('');

    panel.innerHTML = `
        <div class="ts-panel-head">
            <span>🎨 Pick a Colour Theme</span>
            <button type="button" class="ts-close" aria-label="Close theme picker">&times;</button>
        </div>
        <div class="ts-group-title">Sage &amp; Mustard Shades</div>
        <div class="ts-theme-grid">${renderButtons('sage')}</div>
        <div class="ts-group-title">Other Colour Vibes</div>
        <div class="ts-theme-grid">${renderButtons('fresh')}</div>
    `;

    const bar = document.createElement('div');
    bar.className = 'ts-bar';
    bar.innerHTML = `
        <span class="ts-label">Template:</span>
        <div class="ts-links">
            <a href="../template-1/index.html" class="ts-btn ${currentTemplate === 1 ? 'ts-active' : ''}">1</a>
            <a href="../template-2/index.html" class="ts-btn ${currentTemplate === 2 ? 'ts-active' : ''}">2</a>
            <a href="../template-3/index.html" class="ts-btn ${currentTemplate === 3 ? 'ts-active' : ''}">3</a>
            <a href="../index.html" class="ts-btn" title="Back to Template Picker">All</a>
            <button type="button" class="ts-btn ts-theme-toggle">🎨 Colours</button>
        </div>
        <button type="button" class="ts-close" aria-label="Hide template switcher" title="Hide bar">&times;</button>
    `;

    const reopen = document.createElement('button');
    reopen.type = 'button';
    reopen.className = 'ts-reopen';
    reopen.textContent = '🎨 Templates & Colours';

    panel.querySelectorAll('.ts-theme-item').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });
    panel.querySelector('.ts-close').addEventListener('click', () => panel.classList.remove('ts-open'));

    bar.querySelector('.ts-theme-toggle').addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.toggle('ts-open');
    });

    bar.querySelector('.ts-close').addEventListener('click', () => {
        panel.classList.remove('ts-open');
        bar.style.display = 'none';
        reopen.style.display = 'block';
    });

    reopen.addEventListener('click', () => {
        reopen.style.display = 'none';
        bar.style.display = 'flex';
    });

    document.addEventListener('click', (e) => {
        if (!panel.contains(e.target) && !bar.contains(e.target)) {
            panel.classList.remove('ts-open');
        }
    });

    document.body.appendChild(panel);
    document.body.appendChild(bar);
    document.body.appendChild(reopen);

    let savedTheme = 'original';
    try { savedTheme = localStorage.getItem('poochesTheme') || 'original'; } catch(err) {}
    applyTheme(savedTheme);
}
