class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <div class="container">
                    <div class="logo">
                        <a href="index.html">
                            <img src="images/logo.jpg" alt="8Silog Tuburan Logo">
                        </a>
                    </div>
                    <nav id="mainNav" aria-label="Main navigation">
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
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </header>
            <div class="mobile-overlay" id="mobileOverlay"></div>
        `;

        const menuToggle = this.querySelector('#menuToggle');
        const mainNav = this.querySelector('#mainNav');
        const overlay = this.querySelector('#mobileOverlay');

        const closeMenu = () => {
            menuToggle.classList.remove('active');
            mainNav.classList.remove('open');
            overlay.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        };

        const openMenu = () => {
            menuToggle.classList.add('active');
            mainNav.classList.add('open');
            overlay.classList.add('open');
            menuToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        };

        menuToggle.addEventListener('click', () => {
            mainNav.classList.contains('open') ? closeMenu() : openMenu();
        });
        overlay.addEventListener('click', closeMenu);
        mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) closeMenu();
        });
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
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
                    <p>&copy; 2022 8Silog Tuburan. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
