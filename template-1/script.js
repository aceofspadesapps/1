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

        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('nav-open');
            }
        });
    }

    try {
        if (localStorage.getItem('reviewMode') === 'true') {
            document.body.classList.add('review-mode');
        }
    } catch(err) {}
});
