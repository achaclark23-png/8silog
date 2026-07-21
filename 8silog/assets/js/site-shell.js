document.addEventListener('DOMContentLoaded', function () {
    const headerTarget = document.querySelector('[data-site-header]');
    const footerTarget = document.querySelector('[data-site-footer]');

    if (headerTarget) {
        headerTarget.outerHTML = `
            <header>
                <div class="container">
                    <div class="logo">
                        <a href="index.html"><img src="images/logo.jpg" alt="8Silog Tuburan Logo"></a>
                    </div>
                    <nav id="mainNav">
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="menu.html">Menu</a></li>
                            <li><a href="about.html">About</a></li>
                            <li><a href="locations.html">Locations</a></li>
                            <li><a href="contact.html">Contact</a></li>
                            <li><a href="booking.html" class="nav-cta">Book a Table</a></li>
                        </ul>
                    </nav>
                    <button class="menu-toggle" id="menuToggle" type="button" aria-label="Toggle menu" aria-expanded="false">
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </header>`;
    }

    if (footerTarget) {
        footerTarget.outerHTML = `
            <footer>
                <div class="container">
                    <div class="footer-links">
                        <a href="index.html">Home</a>
                        <a href="menu.html">Menu</a>
                        <a href="about.html">About</a>
                        <a href="locations.html">Locations</a>
                        <a href="contact.html">Contact</a>
                    </div>
                    <div class="social-links">
                        <a href="https://www.facebook.com/profile.php?id=100091284997452" target="_blank" rel="noopener noreferrer">Facebook</a>
                    </div>
                    <p>&copy; 2026 8Silog Tuburan. All rights reserved.</p>
                </div>
            </footer>`;
    }

    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (!menuToggle || !mainNav) return;

    const overlay = document.createElement('button');
    overlay.className = 'mobile-overlay';
    overlay.type = 'button';
    overlay.setAttribute('aria-label', 'Close menu');
    document.body.appendChild(overlay);

    function closeMenu() {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        overlay.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    }

    menuToggle.addEventListener('click', function () {
        const isOpen = mainNav.classList.toggle('open');
        menuToggle.classList.toggle('active', isOpen);
        overlay.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);
    });

    overlay.addEventListener('click', closeMenu);
    mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMenu();
    });
});
