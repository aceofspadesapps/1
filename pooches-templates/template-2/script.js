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
    const style = document.createElement('style');
    style.textContent = `
        .template-switcher-pill { display: none !important; }
        .ts-bar {
            position: fixed;
            bottom: 16px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99999;
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(37, 56, 59, 0.96);
            backdrop-filter: blur(10px);
            color: #ffffff;
            padding: 8px 12px;
            border-radius: 999px;
            border: 2px solid #dda15e;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: 0.84rem;
            max-width: calc(100vw - 20px);
            flex-wrap: nowrap;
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
            gap: 6px;
        }
        .ts-btn {
            text-decoration: none;
            color: #ffffff;
            background: rgba(255, 255, 255, 0.12);
            padding: 6px 12px;
            border-radius: 999px;
            font-weight: 700;
            white-space: nowrap;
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
            bottom: 16px;
            right: 16px;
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
        @media (max-width: 640px) {
            .ts-bar {
                padding: 7px 10px;
                gap: 6px;
                font-size: 0.78rem;
            }
            .ts-label { display: none; }
            .ts-btn { padding: 6px 10px; }
        }
    `;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.className = 'ts-bar';
    bar.innerHTML = `
        <span class="ts-label">Change Template:</span>
        <div class="ts-links">
            <a href="../template-1/index.html" class="ts-btn ${currentTemplate === 1 ? 'ts-active' : ''}">Template 1</a>
            <a href="../template-2/index.html" class="ts-btn ${currentTemplate === 2 ? 'ts-active' : ''}">Template 2</a>
            <a href="../template-3/index.html" class="ts-btn ${currentTemplate === 3 ? 'ts-active' : ''}">Template 3</a>
            <a href="../index.html" class="ts-btn" title="Back to Template Picker">All</a>
        </div>
        <button type="button" class="ts-close" aria-label="Hide template switcher" title="Hide bar">&times;</button>
    `;

    const reopen = document.createElement('button');
    reopen.type = 'button';
    reopen.className = 'ts-reopen';
    reopen.textContent = '🎨 Change Template';

    bar.querySelector('.ts-close').addEventListener('click', () => {
        bar.style.display = 'none';
        reopen.style.display = 'block';
    });

    reopen.addEventListener('click', () => {
        reopen.style.display = 'none';
        bar.style.display = 'flex';
    });

    document.body.appendChild(bar);
    document.body.appendChild(reopen);
}
