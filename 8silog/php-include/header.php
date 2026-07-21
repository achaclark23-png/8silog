<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>8Silog Tuburan</title>
    <link rel="stylesheet" href="css/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        /* ====================================================
           MOBILE MENU STYLES
           ==================================================== */
        
        .menu-toggle {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
            padding: 8px;
            z-index: 200;
            background: none;
            border: none;
            position: relative;
        }

        .menu-toggle span {
            width: 28px;
            height: 3px;
            background: #333;
            border-radius: 3px;
            transition: all 0.3s ease;
            display: block;
        }

        .menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 6px);
        }

        .menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }

        .menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -6px);
        }

        @media (max-width: 768px) {
            .menu-toggle {
                display: flex;
            }

            nav {
                position: fixed;
                top: 0;
                right: -100%;
                width: 80%;
                max-width: 350px;
                height: 100vh;
                background: #fff;
                box-shadow: -5px 0 30px rgba(0, 0, 0, 0.15);
                padding: 80px 30px 30px;
                transition: right 0.35s cubic-bezier(0.4, 0, 0.2, 1);
                z-index: 150;
                overflow-y: auto;
            }

            nav.open {
                right: 0;
            }

            nav ul {
                flex-direction: column;
                gap: 5px;
                align-items: stretch;
                padding: 0;
                margin: 0;
                list-style: none;
            }

            nav ul li {
                width: 100%;
                list-style: none;
            }

            nav ul li a {
                display: block;
                padding: 14px 20px;
                font-size: 1.1rem;
                border-radius: 10px;
                transition: background 0.2s;
                color: #333;
                text-decoration: none;
                font-weight: 600;
            }

            nav ul li a:hover {
                background: #f5f5f5;
                color: #e67e22;
            }

            nav ul li a.nav-cta {
                background: #e67e22;
                color: #fff !important;
                text-align: center;
                margin-top: 10px;
            }

            nav ul li a.nav-cta:hover {
                background: #d35400 !important;
            }
        }

        @media (max-width: 480px) {
            nav {
                width: 85%;
                padding: 70px 20px 20px;
            }

            nav ul li a {
                padding: 12px 16px;
                font-size: 1rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <div class="logo">
                <a href="index.html">
                    <img src="images/logo.jpg" alt="8Silog Tuburan Logo">
                </a>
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
            <button class="menu-toggle" id="menuToggle" aria-label="Toggle Menu">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </header>

    <script>
        // ====================================================
        // MOBILE MENU - SIMPLIFIED & WORKING
        // ====================================================
        (function() {
            // Create overlay dynamically (no CSS conflict!)
            const overlay = document.createElement('div');
            overlay.id = 'mobileOverlay';
            overlay.style.cssText = `
                            `;
            document.body.appendChild(overlay);

            const menuToggle = document.getElementById('menuToggle');
            const mainNav = document.getElementById('mainNav');

            if (!menuToggle || !mainNav) {
                console.warn('Menu elements not found!');
                return;
            }

            function openMenu() {
                menuToggle.classList.add('active');
                mainNav.classList.add('open');
                overlay.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }

            function closeMenu() {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('open');
                overlay.style.display = 'none';
                document.body.style.overflow = '';
            }

            function toggleMenu() {
                if (mainNav.classList.contains('open')) {
                    closeMenu();
                } else {
                    openMenu();
                }
            }

            // Toggle menu on button click
            menuToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleMenu();
            });

            // Close menu when clicking overlay
            overlay.addEventListener('click', closeMenu);

            // Close menu when a link is clicked (on mobile)
            document.querySelectorAll('#mainNav ul li a').forEach(function(link) {
                link.addEventListener('click', function() {
                    if (window.innerWidth <= 768) {
                        closeMenu();
                    }
                });
            });

            // Close menu on window resize
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
                    closeMenu();
                }
            });

            // Close menu with ESC key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && mainNav.classList.contains('open')) {
                    closeMenu();
                }
            });
        })();
    </script>
</body>
</html>