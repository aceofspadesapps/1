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
});
