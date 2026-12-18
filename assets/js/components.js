/**
 * Centralized Component Loader
 * Loads single header.html and footer.html across all pages
 * Supports HTTP/HTTPS fetch and zero-CORS file:// inline fallback
 */

(function() {
    // Immediate Address Bar Clean URL Enforcer (Strips .html / index.html from URL without reload)
    (function enforceCleanUrl() {
        if (!window.location.protocol.startsWith('http')) return;
        const path = window.location.pathname;
        let cleanPath = path;

        if (cleanPath.endsWith('/index.html')) {
            cleanPath = cleanPath.slice(0, -10) || '/'; // leaves trailing slash, e.g. /portfolio/ or /
        } else if (cleanPath.endsWith('.html')) {
            cleanPath = cleanPath.slice(0, -5); // removes .html, e.g. /portfolio/articles
        }

        if (cleanPath !== path) {
            window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
        }
    })();

    const HEADER_TEMPLATE = `<!-- Top Persistent Machined Navigation Bar -->
<header class="fixed top-0 left-0 right-0 z-50 border-b border-border-subtle backdrop-blur-md" style="background-color: var(--header-bg);">
    <div class="h-[68px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">

        <!-- Brand Mark -->
        <a class="group flex items-center gap-2.5 min-w-0" href="./">
            <div class="w-8 h-8 rounded-md bg-[#0f1115] text-white dark:bg-surface-container dark:text-text-primary border border-border-subtle flex-shrink-0 flex items-center justify-center transition-colors group-hover:border-primary">
                <span id="header-brand-monogram" class="font-code-sm text-xs font-bold tracking-tight">OA</span>
            </div>
            <div class="flex items-center gap-2 min-w-0">
                <span id="header-brand-name" class="font-headline-sm text-text-primary font-semibold text-sm sm:text-[15px] tracking-tight truncate">Oluwatobi Adejoro</span>
                <span class="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" title="Available for Global Remote"></span>
            </div>
        </a>

        <!-- Center Navigation Links (Flat, Unboxed) -->
        <nav class="hidden lg:flex items-center gap-1" id="nav-links" aria-label="Primary Navigation">
            <a class="nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium" data-page="index" href="./">About</a>
            <a class="nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium" data-page="resume" href="resume">Resume</a>
            <a class="nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium" data-page="portfolio" href="portfolio">Works</a>
            <a class="nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium" data-page="articles" href="articles">Articles</a>
            <a class="nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium" data-page="contact" href="contact">Contact</a>
        </nav>

        <!-- Right Controls: Download CV, Segmented Theme Switcher, Mobile Menu -->
        <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            <a class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-card border border-border-subtle hover:border-border-accent text-text-primary font-code-sm text-xs font-medium transition-colors download-cv-btn flex-shrink-0" href="#" data-cv-download="true" title="Download Verified CV">
                <span>Download CV</span>
                <span aria-hidden="true" class="text-[12px] leading-none">↗</span>
            </a>

            <!-- Segmented Light / Dark Toggle (Inline SVGs for 0ms instant paint) -->
            <button type="button" class="theme-toggle-btn inline-flex items-center p-0.5 rounded-lg bg-surface-container border border-border-subtle text-text-muted flex-shrink-0" title="Toggle Light / Dark Mode" aria-label="Toggle Light / Dark Mode">
                <span class="theme-seg-sun w-7 h-7 rounded-md flex items-center justify-center">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="4"></circle>
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                    </svg>
                </span>
                <span class="theme-seg-moon w-7 h-7 rounded-md flex items-center justify-center">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                </span>
            </button>

            <!-- Mobile Hamburger Toggle (Inline SVG for 0ms instant paint) -->
            <button id="mobile-menu-toggle" type="button" class="lg:hidden w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-text-primary hover:bg-surface-container-high transition-colors border border-border-subtle flex-shrink-0" aria-label="Toggle Navigation Menu">
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
        </div>

    </div>
</header>

<!-- Mobile Drawer Overlay & Menu -->
<div id="mobile-menu-backdrop" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 opacity-0 pointer-events-none transition-opacity duration-300"></div>
<div id="mobile-menu-drawer" class="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-surface-card border-l border-border-subtle z-50 p-6 flex flex-col justify-between transform translate-x-full transition-transform duration-300">
    <div>
        <div class="flex items-center justify-between pb-5 border-b border-border-subtle mb-5">
            <div class="flex items-center gap-2.5">
                <div id="mobile-brand-monogram" class="w-8 h-8 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center font-bold font-code-sm text-xs">OA</div>
                <span class="font-headline-sm text-text-primary font-semibold text-sm">Navigation</span>
            </div>
            <button id="mobile-menu-close" type="button" class="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-text-muted hover:text-text-primary border border-border-subtle" aria-label="Close Menu">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
        <nav class="flex flex-col gap-1.5" id="mobile-nav-links">
            <a class="mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between" data-page="index" href="./">
                <span>About</span>
                <span class="material-symbols-outlined text-[18px]">person</span>
            </a>
            <a class="mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between" data-page="resume" href="resume">
                <span>Resume &amp; Skills</span>
                <span class="material-symbols-outlined text-[18px]">description</span>
            </a>
            <a class="mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between" data-page="portfolio" href="portfolio">
                <span>Featured Works</span>
                <span class="material-symbols-outlined text-[18px]">layers</span>
            </a>
            <a class="mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between" data-page="articles" href="articles">
                <span>Articles &amp; Insights</span>
                <span class="material-symbols-outlined text-[18px]">edit_note</span>
            </a>
            <a class="mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between" data-page="contact" href="contact">
                <span>Contact</span>
                <span class="material-symbols-outlined text-[18px]">mail</span>
            </a>
        </nav>
    </div>
    <div class="pt-5 border-t border-border-subtle space-y-2.5">
        <div class="grid grid-cols-2 gap-2">
            <a href="https://github.com/Adejorooluwatobi" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-lg bg-surface-container text-text-primary text-xs font-code-sm font-medium flex items-center justify-center gap-1.5 border border-border-subtle hover:border-border-accent transition-colors">
                <span>GitHub</span>
                <span class="material-symbols-outlined text-[14px]">north_east</span>
            </a>
            <a href="https://www.linkedin.com/in/adejoro-oluwatobi-6009411b5/" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-lg bg-surface-container text-text-primary text-xs font-code-sm font-medium flex items-center justify-center gap-1.5 border border-border-subtle hover:border-border-accent transition-colors">
                <span>LinkedIn</span>
                <span class="material-symbols-outlined text-[14px]">north_east</span>
            </a>
        </div>
        <button type="button" class="theme-toggle-btn w-full py-2 px-3.5 rounded-lg bg-surface-container text-text-primary font-code-sm text-xs flex items-center justify-between border border-border-subtle">
            <span class="flex items-center gap-2">
                <span class="material-symbols-outlined theme-icon text-[16px]">light_mode</span>
                <span>Switch Theme</span>
            </span>
            <span class="text-text-muted">Light / Dark</span>
        </button>
        <a class="w-full py-2.5 px-4 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-sm font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity download-cv-btn" href="#" data-cv-download="true">
            <span>Download CV</span>
            <span class="material-symbols-outlined text-[16px]">north_east</span>
        </a>
        <button onclick="copyEmailToClipboard('adejorotgold1@yahoo.com')" class="w-full py-2 px-3.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary font-code-sm text-xs flex items-center justify-center gap-1.5 border border-border-subtle">
            <span class="material-symbols-outlined text-[15px]">content_copy</span>
            <span>adejorotgold1@yahoo.com</span>
        </button>
    </div>
</div>`;

    const FOOTER_TEMPLATE = `<!-- Universal Persistent Machined Footer -->
<footer class="w-full border-t border-border-subtle mt-auto py-7" style="background-color: var(--footer-bg);">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <div class="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <div class="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span class="font-code-sm text-xs font-bold text-text-primary px-1.5 py-0.5 rounded bg-surface-container border border-border-subtle">OA</span>
                <span class="text-text-secondary text-xs font-medium">© 2026 Oluwatobi Adejoro</span>
                <span class="text-text-muted text-xs">·</span>
                <span class="font-code-sm text-[11px] text-primary inline-flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    <span>Open to Global Remote</span>
                </span>
            </div>
            <p class="font-code-sm text-[11px] text-text-muted">Full-Stack, Distributed Systems &amp; Applied AI — Engineered for scale &amp; resilience.</p>
        </div>
        <div class="flex flex-wrap items-center justify-center md:justify-end gap-2 w-full md:w-auto">
            <a class="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-card text-text-secondary hover:text-text-primary hover:border-border-accent transition-colors font-code-sm text-xs border border-border-subtle" href="https://github.com/Adejorooluwatobi" rel="noopener noreferrer" target="_blank">
                <span>GitHub</span>
                <span class="material-symbols-outlined text-[13px]">north_east</span>
            </a>
            <a class="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-card text-text-secondary hover:text-text-primary hover:border-border-accent transition-colors font-code-sm text-xs border border-border-subtle" href="https://www.linkedin.com/in/adejoro-oluwatobi-6009411b5/" rel="noopener noreferrer" target="_blank">
                <span>LinkedIn</span>
                <span class="material-symbols-outlined text-[13px]">north_east</span>
            </a>
            <a class="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-card text-text-secondary hover:text-text-primary hover:border-border-accent transition-colors font-code-sm text-xs border border-border-subtle" href="https://x.com/tgold_adejoro" rel="noopener noreferrer" target="_blank">
                <span>𝕏</span>
                <span class="material-symbols-outlined text-[13px]">north_east</span>
            </a>
            <button onclick="copyEmailToClipboard('adejorotgold1@yahoo.com')" class="flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-surface-card text-text-secondary hover:text-text-primary hover:border-border-accent transition-colors font-code-sm text-xs border border-border-subtle" title="Click to copy email">
                <span class="material-symbols-outlined text-[14px]">content_copy</span>
                <span class="truncate max-w-[170px] sm:max-w-none">adejorotgold1@yahoo.com</span>
            </button>
        </div>
    </div>
</footer>`;

    async function loadComponent(elementId, externalFile, inlineFallback) {
        const container = document.getElementById(elementId);
        if (!container) return;

        // Populate inline fallback immediately if container is empty (0ms initial render)
        if (!container.innerHTML.trim() && inlineFallback) {
            container.innerHTML = inlineFallback;
        }

        // Try fetch if served via HTTP/HTTPS
        if (window.location.protocol.startsWith('http')) {
            try {
                const res = await fetch(externalFile);
                if (res.ok) {
                    const text = await res.text();
                    if (text && container.innerHTML !== text) {
                        container.innerHTML = text;
                    }
                    return;
                }
            } catch (e) {
                // Network or CORS issue; fallback template is already active
            }
        }
    }

    function setActiveNavigation() {
        const currentPath = window.location.pathname.toLowerCase();
        let page = currentPath.split('/').pop() || 'index';
        if (page.endsWith('.html')) page = page.slice(0, -5);
        if (page === '' || page === 'index') page = 'index';
        if (page === 'blog') page = 'articles';

        function isPageMatch(link) {
            let linkPage = (link.getAttribute('data-page') || link.getAttribute('href') || '').toLowerCase();
            if (linkPage.endsWith('.html')) linkPage = linkPage.slice(0, -5);
            if (linkPage.startsWith('./')) linkPage = linkPage.slice(2);
            if (linkPage === '' || linkPage === 'index') linkPage = 'index';
            return linkPage === page;
        }

        // Desktop links
        const navLinks = document.querySelectorAll('.nav-item');
        navLinks.forEach(link => {
            if (isPageMatch(link)) {
                link.className = 'nav-item nav-active-dark px-3 py-1.5 rounded-md text-text-primary font-semibold bg-surface-container dark:bg-transparent transition-colors text-sm';
                link.setAttribute('aria-current', 'page');
            } else {
                link.className = 'nav-item px-3 py-1.5 rounded-md text-text-secondary hover:text-text-primary transition-colors text-sm font-medium';
                link.removeAttribute('aria-current');
            }
        });

        // Mobile links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-item');
        mobileNavLinks.forEach(link => {
            if (isPageMatch(link)) {
                link.className = 'mobile-nav-item px-3.5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-semibold text-sm flex items-center justify-between';
                link.setAttribute('aria-current', 'page');
            } else {
                link.className = 'mobile-nav-item px-3.5 py-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors text-sm font-medium flex items-center justify-between';
                link.removeAttribute('aria-current');
            }
        });
    }

    /**
     * Dynamic Favicon Generator & Real-Time Logo Synchronizer
     * Automatically generates vector SVG / Canvas favicon from monogram text (e.g. OA, AO)
     */
    let isUpdatingFaviconLogo = false;

    function generateFaviconSvgDataUri(monogram) {
        const text = (monogram || 'OA').trim().slice(0, 3).toUpperCase();
        const fontSize = text.length > 2 ? 22 : 28;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect x="1" y="1" width="62" height="62" rx="14" fill="#0f1115" stroke="#34d399" stroke-width="2.5"/><text x="50%" y="54%" font-family="'JetBrains Mono', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, monospace" font-size="${fontSize}" font-weight="800" fill="#f4f5f7" text-anchor="middle" dominant-baseline="middle" letter-spacing="-0.5">${text}</text></svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    function generateFaviconCanvasDataUri(monogram) {
        try {
            const text = (monogram || 'OA').trim().slice(0, 3).toUpperCase();
            const canvas = document.createElement('canvas');
            canvas.width = 64;
            canvas.height = 64;
            const ctx = canvas.getContext('2d');
            if (!ctx) return null;

            const rx = 15;
            ctx.beginPath();
            ctx.moveTo(rx, 0);
            ctx.lineTo(64 - rx, 0);
            ctx.quadraticCurveTo(64, 0, 64, rx);
            ctx.lineTo(64, 64 - rx);
            ctx.quadraticCurveTo(64, 64, 64 - rx, 64);
            ctx.lineTo(rx, 64);
            ctx.quadraticCurveTo(0, 64, 0, 64 - rx);
            ctx.lineTo(0, rx);
            ctx.quadraticCurveTo(0, 0, rx, 0);
            ctx.closePath();

            const grad = ctx.createLinearGradient(0, 0, 64, 64);
            grad.addColorStop(0, '#0f1115');
            grad.addColorStop(1, '#161a22');
            ctx.fillStyle = grad;
            ctx.fill();

            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = `800 ${text.length > 2 ? '22px' : '28px'} "JetBrains Mono", -apple-system, BlinkMacSystemFont, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, 32, 35);

            return canvas.toDataURL('image/png');
        } catch (e) {
            return null;
        }
    }

    function updateDynamicFavicon(monogram) {
        const text = (monogram || 'OA').trim().slice(0, 3).toUpperCase();
        const svgUri = generateFaviconSvgDataUri(text);
        const pngUri = generateFaviconCanvasDataUri(text);

        let svgIcon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
        if (!svgIcon) {
            svgIcon = document.createElement('link');
            svgIcon.rel = 'icon';
            svgIcon.type = 'image/svg+xml';
            document.head.appendChild(svgIcon);
        }
        svgIcon.href = svgUri;

        let pngIcon = document.querySelector('link[rel="alternate icon"], link[rel="shortcut icon"], link[rel="icon"]:not([type="image/svg+xml"])');
        if (!pngIcon) {
            pngIcon = document.createElement('link');
            pngIcon.rel = 'alternate icon';
            pngIcon.type = 'image/png';
            document.head.appendChild(pngIcon);
        }
        pngIcon.href = pngUri || svgUri;
    }

    function initFaviconLogoObserver() {
        const monogramEl = document.getElementById('header-brand-monogram') || document.querySelector('.font-code-md.text-primary');
        if (!monogramEl) return;

        const initial = monogramEl.textContent.trim();
        if (initial) {
            updateDynamicFavicon(initial);
        }

        const observer = new MutationObserver(() => {
            if (isUpdatingFaviconLogo) return;
            const updated = monogramEl.textContent.trim();
            if (updated) {
                updateDynamicFavicon(updated);
            }
        });

        observer.observe(monogramEl, { childList: true, characterData: true, subtree: true });
    }

    window.setPortfolioFavicon = function(monogram) {
        if (!monogram) return;
        const clean = monogram.trim().slice(0, 3).toUpperCase();
        isUpdatingFaviconLogo = true;
        document.querySelectorAll('#header-brand-monogram, #mobile-brand-monogram, .font-code-md.text-primary, #mobile-menu-drawer .font-code-md').forEach(el => {
            el.textContent = clean;
        });
        const fallbackEl = document.getElementById('hero-avatar-fallback');
        if (fallbackEl) fallbackEl.textContent = clean;
        isUpdatingFaviconLogo = false;
        updateDynamicFavicon(clean);
    };

    function getInitialsFromName(name) {
        if (!name) return 'OA';
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return 'OA';
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    window.getInitialsFromName = getInitialsFromName;

    async function hydrateNavigationComponents() {
        if (!window.PortfolioApi) return;
        try {
            const nav = await window.PortfolioApi.getNavigation();
            if (!nav) return;

            // Brand Monogram & Favicon Sync
            // Compute monogram from full name so name changes (e.g. Adejoro Oluwatobi -> AO) immediately update both logo and tab favicon
            const resolvedMonogram = nav.fullName 
                ? getInitialsFromName(nav.fullName) 
                : (nav.monogram || 'OA');
            window.setPortfolioFavicon(resolvedMonogram);

            // Full Name & Title
            if (nav.fullName) {
                const brandEl = document.getElementById('header-brand-name');
                if (brandEl) brandEl.textContent = nav.fullName;
                const currentTitle = document.title;
                const rolePart = currentTitle.includes('—') ? currentTitle.split('—')[1] : (nav.primaryTitle || 'Senior Software Engineer');
                document.title = `${nav.fullName} — ${rolePart.trim()}`;
            }
            if (nav.primaryTitle) {
                const titleEl = document.getElementById('header-primary-title');
                if (titleEl) titleEl.textContent = nav.primaryTitle;
                document.querySelectorAll('header .font-code-sm.text-text-muted').forEach(el => {
                    el.textContent = nav.primaryTitle;
                });
            }

            // Availability Badge
            if (nav.availabilityText) {
                document.querySelectorAll('.font-label-badge').forEach(el => {
                    if (el.textContent.includes('Available for')) {
                        el.textContent = nav.availabilityText;
                    }
                });
            }

            // CV Download link (Direct Cloudinary URL)
            if (nav.cvFileUrl) {
                const formattedCv = window.PortfolioApi ? window.PortfolioApi.formatImageUrl(nav.cvFileUrl) : nav.cvFileUrl;
                const cvBtns = document.querySelectorAll('a[data-cv-download="true"], a.download-cv-btn, a[download]');
                cvBtns.forEach(btn => {
                    btn.setAttribute('href', formattedCv);
                    btn.setAttribute('target', '_blank');
                    btn.setAttribute('rel', 'noopener noreferrer');
                    if (nav.cvDownloadName) {
                        btn.setAttribute('download', nav.cvDownloadName);
                    }
                });
            }

            // Footer Copyright & Tagline
            if (nav.copyrightText) {
                const copyEl = document.querySelector('#site-footer .font-code-sm');
                if (copyEl && copyEl.textContent.includes('©')) {
                    copyEl.innerHTML = nav.copyrightText;
                }
            }
            if (nav.footerTagline) {
                const tagEl = document.querySelector('#site-footer .font-headline-sm');
                if (tagEl) tagEl.textContent = nav.footerTagline;
            }
        } catch (e) {
            console.debug('[components.js] Navigation dynamic hydration deferred:', e.message);
        }
    }

    async function init() {
        await Promise.all([
            loadComponent('site-header', 'header.html', HEADER_TEMPLATE),
            loadComponent('site-footer', 'footer.html', FOOTER_TEMPLATE)
        ]);

        setActiveNavigation();

        // Local file:// protocol compatibility guard (appends .html if opened directly from local disk)
        if (window.location.protocol === 'file:') {
            document.querySelectorAll('a[href]').forEach(a => {
                const href = a.getAttribute('href');
                if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.includes('.html')) {
                    if (href === './') {
                        a.setAttribute('href', 'index.html');
                    } else if (href.includes('#')) {
                        const [p, h] = href.split('#');
                        a.setAttribute('href', p + '.html#' + h);
                    } else {
                        a.setAttribute('href', href + '.html');
                    }
                }
            });
        }

        initFaviconLogoObserver();

        // 1. Dispatch components:ready IMMEDIATELY so UI listeners (hamburger, theme) attach without waiting on backend!
        document.dispatchEvent(new CustomEvent('components:ready'));

        // 2. Hydrate dynamic backend navigation asynchronously in the background (NON-BLOCKING)
        hydrateNavigationComponents().catch(err => {
            console.debug('[components.js] Background navigation hydration deferred:', err.message);
        });

        // 3. Global Delegated Click Handler for Mobile Drawer (Indestructible: works from ms 0, offline, or online)
        document.addEventListener('click', (e) => {
            // Mobile Hamburger Open
            const toggleBtn = e.target.closest('#mobile-menu-toggle');
            if (toggleBtn) {
                e.preventDefault();
                const drawer = document.getElementById('mobile-menu-drawer');
                const backdrop = document.getElementById('mobile-menu-backdrop');
                if (drawer) drawer.classList.remove('translate-x-full');
                if (backdrop) {
                    backdrop.classList.remove('opacity-0', 'pointer-events-none');
                    backdrop.classList.add('opacity-100');
                }
                document.body.style.overflow = 'hidden';
                return;
            }

            // Mobile Hamburger Close (Close button, dark backdrop, or mobile nav link tap)
            const closeBtn = e.target.closest('#mobile-menu-close');
            const backdrop = e.target.closest('#mobile-menu-backdrop');
            const mobileLink = e.target.closest('#mobile-nav-links a');
            if (closeBtn || backdrop || mobileLink) {
                const drawer = document.getElementById('mobile-menu-drawer');
                const backdropEl = document.getElementById('mobile-menu-backdrop');
                if (drawer) drawer.classList.add('translate-x-full');
                if (backdropEl) {
                    backdropEl.classList.add('opacity-0', 'pointer-events-none');
                    backdropEl.classList.remove('opacity-100');
                }
                document.body.style.overflow = '';
            }
        });

        // Safe CV download click handler (if clicked before hydration completes or during cold-start)
        document.addEventListener('click', async (e) => {
            const btn = e.target.closest('a[data-cv-download="true"], a.download-cv-btn');
            if (!btn) return;
            const currentHref = btn.getAttribute('href');
            if (!currentHref || currentHref === '#' || currentHref.startsWith('javascript:')) {
                e.preventDefault();
                if (window.PortfolioApi) {
                    const origHtml = btn.innerHTML;
                    btn.style.pointerEvents = 'none';
                    btn.innerHTML = `<span class="material-symbols-outlined text-[18px] animate-spin">progress_activity</span><span>Fetching CV...</span>`;
                    try {
                        const nav = await window.PortfolioApi.getNavigation();
                        if (nav && nav.cvFileUrl) {
                            const formatted = window.PortfolioApi.formatImageUrl(nav.cvFileUrl);
                            btn.setAttribute('href', formatted);
                            btn.setAttribute('target', '_blank');
                            btn.setAttribute('rel', 'noopener noreferrer');
                            window.open(formatted, '_blank');
                        } else {
                            alert('CV document is currently being updated. Please check back shortly or reach out via contact inquiry.');
                        }
                    } catch (err) {
                        alert('Backend server is currently waking up from standby. Please retry in a few seconds.');
                    } finally {
                        btn.style.pointerEvents = '';
                        btn.innerHTML = origHtml;
                    }
                }
            }
        });

        // SWR live update listener for navigation & profile updates
        window.addEventListener('portfolio:data-updated', (event) => {
            const ep = event.detail?.endpoint;
            if (ep === '/Navigation' || ep === '/Profile' || ep === '/Profile/hero') {
                hydrateNavigationComponents();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();