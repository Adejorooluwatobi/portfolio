/**
 * Portfolio Core JavaScript
 * Oluwatobi Adejoro - Fullstack Software Engineer
 * Dynamic API Hydration & Interactive Component Engine
 */

/**
 * Universal Rich-Text Formatting Engine
 * Transforms custom formatting signs into styled HTML:
 * - **bold** -> <strong>
 * - ~~almost invisible~~ -> <span class="almost-invisible">
 * - \italic\ or \\italic\\ or *italic* or _italic_ -> <em>
 * - `code` -> <code>
 */
function formatRichText(raw) {
    if (!raw || typeof raw !== 'string') return '';
    
    // 1. Sanitize raw HTML tags to prevent XSS
    let safe = raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    
    // 2. Inline Code: `code`
    safe = safe.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-surface-container-high font-code-sm text-xs text-primary border border-border-subtle">$1</code>');

    // 3. Bold: **text**
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-text-primary">$1</strong>');

    // 4. Almost Invisible (Ghost Text): ~~text~~
    safe = safe.replace(/~~([^~]+)~~/g, '<span class="almost-invisible" title="Hover to reveal text">$1</span>');

    // 5. Italic: \\text\\ or \text\ or *text* or _text_
    safe = safe.replace(/\\\\([^\\]+)\\\\/g, '<em class="italic text-text-secondary">$1</em>');
    safe = safe.replace(/\\([^\\]+)\\/g, '<em class="italic text-text-secondary">$1</em>');
    safe = safe.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em class="italic text-text-secondary">$1</em>');
    safe = safe.replace(/(?<!_)_([^_]+)_(?!_)/g, '<em class="italic text-text-secondary">$1</em>');

    // 6. Double newlines to paragraph break, single newline to <br/>
    safe = safe.replace(/\r\n/g, '\n');
    safe = safe.replace(/\n\n+/g, '<br/><br/>');
    safe = safe.replace(/\n/g, '<br/>');

    return safe;
}
window.formatRichText = formatRichText;

function initHeaderAndThemeListeners() {
    // Theme Toggle (Dark / Light mode)
    const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');

    function updateThemeIcons() {
        const isDark = document.documentElement.classList.contains('dark');
        themeToggleBtns.forEach(btn => {
            const icon = btn.querySelector('.theme-icon');
            if (icon) {
                icon.textContent = isDark ? 'light_mode' : 'dark_mode';
            }
            btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
            btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
        });
    }

    window.toggleTheme = function() {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        updateThemeIcons();
    };

    themeToggleBtns.forEach(btn => {
        btn.removeEventListener('click', window.toggleTheme);
        btn.addEventListener('click', window.toggleTheme);
    });
    updateThemeIcons();

    // Mobile Menu Drawer Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');

    function openMobileMenu() {
        if (!mobileMenuDrawer) return;
        mobileMenuDrawer.classList.remove('translate-x-full');
        if (mobileMenuBackdrop) {
            mobileMenuBackdrop.classList.remove('opacity-0', 'pointer-events-none');
            mobileMenuBackdrop.classList.add('opacity-100');
        }
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        if (!mobileMenuDrawer) return;
        mobileMenuDrawer.classList.add('translate-x-full');
        if (mobileMenuBackdrop) {
            mobileMenuBackdrop.classList.add('opacity-0', 'pointer-events-none');
            mobileMenuBackdrop.classList.remove('opacity-100');
        }
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.removeEventListener('click', openMobileMenu);
        mobileMenuBtn.addEventListener('click', openMobileMenu);
    }
    if (mobileMenuCloseBtn) {
        mobileMenuCloseBtn.removeEventListener('click', closeMobileMenu);
        mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
    }
    if (mobileMenuBackdrop) {
        mobileMenuBackdrop.removeEventListener('click', closeMobileMenu);
        mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
    }
}

// 2. Toast Notification Engine
window.showToast = function(message) {
    let toast = document.getElementById('portfolio-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'portfolio-toast';
        toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl machined-tile text-text-primary transition-all duration-300 transform translate-y-12 opacity-0 pointer-events-none font-code-sm text-xs';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `
        <span class="material-symbols-outlined text-primary text-[18px]">check_circle</span>
        <span>${message}</span>
    `;
    toast.classList.remove('translate-y-12', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
        toast.classList.add('translate-y-12', 'opacity-0', 'pointer-events-none');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3200);
};

window.copyEmailToClipboard = function(email = 'adejorotgold1@yahoo.com') {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
            showToast(`Copied ${email} to clipboard!`);
        }).catch(() => fallbackCopy(email));
    } else {
        fallbackCopy(email);
    }

    function fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied ${text} to clipboard!`);
    }
};

// 3. Project Filter Tabs
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-item');

    if (filterButtons.length && projectCards.length) {
        const activeBtn = document.querySelector('.project-filter-btn.bg-primary-container');
        const initialFilter = activeBtn ? (activeBtn.getAttribute('data-filter') || 'all') : 'all';

        if (initialFilter !== 'all') {
            projectCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '').split(' ');
                if (categories.includes(initialFilter) || card.classList.contains(initialFilter)) {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
        }

        filterButtons.forEach(btn => {
            btn.onclick = () => {
                filterButtons.forEach(b => {
                    b.classList.remove('bg-primary-container', 'text-on-primary-container', 'font-semibold', 'border-transparent');
                    b.classList.add('bg-surface-card', 'text-text-secondary', 'border', 'border-border-subtle');
                });
                btn.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold', 'border-transparent');
                btn.classList.remove('bg-surface-card', 'text-text-secondary', 'border-border-subtle');

                const filter = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const categories = (card.getAttribute('data-category') || '').split(' ');
                    if (filter === 'all' || categories.includes(filter) || card.classList.contains(filter)) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 200);
                    }
                });
            };
        });
    }
}

// 4. Contact Form Live Submission (REST API + Formspree fallback)
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const statusBox = document.getElementById('form-status');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="inline-block w-4 h-4 border-2 border-on-primary-container/25 border-t-on-primary-container rounded-full animate-spin"></span>
                <span>Transmitting message...</span>
            `;
        }

        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const scope = document.getElementById('scope')?.value || 'general';
        const message = document.getElementById('message')?.value || '';

        let success = false;
        let successMsg = 'Your message has been received! I will reply within 24 hours.';

        // Primary: ASP.NET Core Backend API
        if (window.PortfolioApi) {
            try {
                const apiRes = await window.PortfolioApi.submitInquiry({
                    name: name,
                    email: email,
                    inquiryType: scope,
                    message: message
                });
                if (apiRes && apiRes.success) {
                    success = true;
                    if (apiRes.message) successMsg = apiRes.message;
                }
            } catch (err) {
                console.warn('[Contact] Backend submission failed, falling back to Formspree...', err);
            }
        }

        // Secondary: Formspree Fallback
        if (!success) {
            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    success = true;
                }
            } catch (fallbackErr) {
                console.error('[Contact] Formspree fallback failed:', fallbackErr);
            }
        }

        if (success) {
            contactForm.reset();
            if (statusBox) {
                statusBox.className = 'p-4 rounded-xl bg-secondary/15 text-secondary border border-secondary/30 font-body-sm flex items-center gap-3 transition-all';
                statusBox.innerHTML = `
                    <span class="material-symbols-outlined text-[22px] shrink-0 text-secondary">verified</span>
                    <div>
                        <div class="font-semibold text-text-primary">Message Dispatched Successfully!</div>
                        <div class="text-text-secondary">${successMsg}</div>
                    </div>
                `;
                statusBox.classList.remove('hidden');
            }
            showToast('Message sent! I will reply within 24 hours.');
        } else {
            if (statusBox) {
                statusBox.className = 'p-4 rounded-xl bg-error/15 text-error border border-error/30 font-body-sm flex items-center gap-3 transition-all';
                statusBox.innerHTML = `
                    <span class="material-symbols-outlined text-[22px] shrink-0 text-error">error</span>
                    <div>
                        <div class="font-semibold text-text-primary">Failed to dispatch message</div>
                        <div class="text-text-secondary">Please email me directly at <a href="mailto:adejorotgold1@yahoo.com" class="underline text-primary">adejorotgold1@yahoo.com</a>.</div>
                    </div>
                `;
                statusBox.classList.remove('hidden');
            }
        }

        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }
    });
}

// 5. Dynamic Case Study Modal
window.openProjectModal = async function(projectId) {
    const modalBackdrop = document.getElementById('case-study-modal');
    const modalContentContainer = document.getElementById('case-study-content');
    if (!modalBackdrop || !modalContentContainer) return;

    modalContentContainer.innerHTML = `
        <div class="py-20 flex flex-col items-center justify-center gap-3">
            <div class="w-9 h-9 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <span class="font-code-sm text-xs text-text-muted">Loading architectural case study...</span>
        </div>
    `;
    modalBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    modalBackdrop.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';

    // In-memory cached lookup
    const cachedProject = (window._loadedProjects && Array.isArray(window._loadedProjects)) ?
        window._loadedProjects.find(p => p.id === projectId || p.slug === projectId) : null;

    try {
        let project = null;
        if (window.PortfolioApi) {
            try {
                project = await window.PortfolioApi.getProjectByIdOrSlug(projectId);
            } catch (apiErr) {
                console.warn('[CaseStudy] API lookup failed, falling back to cached project:', apiErr.message);
            }
        }

        if (!project && cachedProject) {
            project = cachedProject;
        }

        if (!project) throw new Error('Project details not available.');

        const cs = project.caseStudy || {};
        const title = cs.title || project.title || 'Architectural Project';
        const category = cs.categoryLabel || project.categoryBadgeText || 'Fullstack Architecture';
        const year = cs.year || project.timeframe || '';
        const client = cs.clientName || project.clientName || 'Production System';
        const summary = cs.summary || project.shortDescription || 'Comprehensive engineering solution deployed in high-availability cloud environments.';
        
        let highlights = [];
        if (cs.highlights && Array.isArray(cs.highlights) && cs.highlights.length > 0) {
            highlights = cs.highlights.map(h => typeof h === 'string' ? h : (h.highlightText || ''));
        } else {
            highlights = [
                'Engineered for resilient web traffic, optimal caching, and sub-second latencies.',
                'Designed with modular domain patterns, automated testing, and CI/CD automation.',
                'Full cross-browser responsiveness, high accessibility, and modern UI performance.'
            ];
        }

        let techs = [];
        if (cs.technologies && Array.isArray(cs.technologies) && cs.technologies.length > 0) {
            techs = cs.technologies.map(t => typeof t === 'string' ? t : (t.name || t.tagName || ''));
        } else if (project.tags && Array.isArray(project.tags)) {
            techs = project.tags.map(t => typeof t === 'string' ? t : (t.tagName || t.name || ''));
        }

        const liveUrl = cs.liveUrl || project.liveUrl || '';
        const githubUrl = project.githubUrl || '';
        const rawImage = cs.heroImageUrl || project.imageUrl || 'assets/img/work/logo (1).png';
        const image = window.PortfolioApi ? window.PortfolioApi.formatImageUrl(rawImage) : rawImage;

        modalContentContainer.innerHTML = `
            <div class="relative w-full h-52 sm:h-72 bg-surface-container rounded-xl overflow-hidden mb-6 flex items-center justify-center p-6 border border-border-subtle group">
                <img src="${image}" alt="${title}" class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                <span class="status-pill absolute top-3.5 left-3.5 font-code-sm text-[11px] font-medium px-2.5 py-1 rounded-md">
                    ${category}
                </span>
                ${year ? `
                    <span class="absolute top-3.5 right-3.5 font-code-sm text-[11px] px-2.5 py-1 rounded-md bg-surface-card/90 text-text-secondary border border-border-subtle">
                        ${year}
                    </span>
                ` : ''}
            </div>

            <div class="mb-4">
                <h3 class="font-headline-lg text-xl sm:text-2xl text-text-primary font-bold leading-tight mb-2.5">${title}</h3>
                <div class="flex flex-wrap items-center gap-2.5">
                    <span class="status-pill font-code-sm text-[11px] flex items-center gap-1.5 px-2.5 py-1 rounded-md">
                        <span class="material-symbols-outlined text-[14px]">verified</span>
                        <span>Client: ${client}</span>
                    </span>
                    ${year ? `
                        <span class="font-code-sm text-xs text-text-muted flex items-center gap-1">
                            <span class="material-symbols-outlined text-[14px]">calendar_today</span>
                            <span>${year}</span>
                        </span>
                    ` : ''}
                </div>
            </div>

            <div class="p-4 rounded-xl bg-surface-container border border-border-subtle mb-6">
                <h4 class="font-code-sm text-[11px] text-text-muted uppercase tracking-widest mb-2 font-semibold">System Architecture &amp; Overview</h4>
                <p class="font-body-md text-sm text-text-secondary leading-relaxed">
                    ${formatRichText(summary)}
                </p>
            </div>

            ${highlights.length > 0 ? `
                <div class="mb-6">
                    <h4 class="font-code-sm text-[11px] text-text-muted uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary text-[16px]">verified_user</span>
                        <span>Key Highlights &amp; Engineering Feats</span>
                    </h4>
                    <ul class="space-y-2">
                        ${highlights.map(f => `
                            <li class="flex items-start gap-2.5 font-body-sm text-sm text-text-secondary bg-surface-container p-3 rounded-lg border border-border-subtle">
                                <span class="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check_circle</span>
                                <span class="leading-relaxed">${formatRichText(f)}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}

            ${techs.length > 0 ? `
                <div class="mb-6">
                    <h4 class="font-code-sm text-[11px] text-text-muted uppercase tracking-widest mb-2.5 font-semibold">Technologies &amp; Infrastructure</h4>
                    <div class="flex flex-wrap gap-1.5">
                        ${techs.map(s => `
                            <span class="font-code-sm text-xs px-2.5 py-1 rounded bg-surface-container text-text-secondary border border-border-subtle">${s}</span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-border-subtle mt-4">
                <div class="flex flex-wrap items-center gap-2">
                    ${liveUrl ? `
                        <a href="${liveUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                            <span>Inspect Live Deployment</span>
                            <span class="material-symbols-outlined text-[15px]">arrow_outward</span>
                        </a>
                    ` : ''}
                    ${githubUrl ? `
                        <a href="${githubUrl}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-surface-container text-text-primary font-code-sm text-xs font-medium flex items-center gap-1.5 hover:border-border-strong transition-colors border border-border-subtle">
                            <span>View Source</span>
                            <span class="material-symbols-outlined text-[15px]">code</span>
                        </a>
                    ` : ''}
                </div>
                <button type="button" onclick="closeProjectModal()" class="px-4 py-2 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary font-headline-sm text-xs transition-colors border border-border-subtle">
                    Close
                </button>
            </div>
        `;
    } catch (err) {
        modalContentContainer.innerHTML = `
            <div class="p-8 text-center flex flex-col items-center">
                <div class="w-12 h-12 rounded-full bg-error/10 text-error flex items-center justify-center mb-3">
                    <span class="material-symbols-outlined text-[24px]">error_outline</span>
                </div>
                <p class="text-text-primary font-semibold mb-1">Could not load case study details</p>
                <p class="text-text-muted text-xs mb-5 max-w-sm">${err.message || 'The requested project could not be retrieved at this time.'}</p>
                <button type="button" onclick="closeProjectModal()" class="px-5 py-2 rounded-xl bg-surface-container-high text-text-primary hover:bg-surface-container text-xs font-medium border border-border-subtle transition-colors">Close</button>
            </div>
        `;
    }
};

window.closeProjectModal = function() {
    const modalBackdrop = document.getElementById('case-study-modal');
    if (!modalBackdrop) return;
    modalBackdrop.classList.add('opacity-0', 'pointer-events-none');
    modalBackdrop.classList.remove('opacity-100');
    document.body.style.overflow = '';
};

// 6. Developer Avatar Lightbox Modal
window.openAvatarModal = function() {
    const modal = document.getElementById('avatar-lightbox-modal');
    const imgEl = document.getElementById('avatar-lightbox-img');
    const heroAvatar = document.getElementById('hero-avatar');
    if (!modal) return;

    if (imgEl && heroAvatar && heroAvatar.src && heroAvatar.style.display !== 'none') {
        imgEl.src = heroAvatar.src;
        imgEl.alt = heroAvatar.alt || 'Developer Portrait';
    } else if (imgEl) {
        imgEl.src = 'assets/img/parsonal-info/oluwatobi-img.jpg';
    }

    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    const card = document.getElementById('avatar-lightbox-card');
    if (card) {
        card.classList.remove('scale-95');
        card.classList.add('scale-100');
    }
    document.body.style.overflow = 'hidden';
};

window.closeAvatarModal = function() {
    const modal = document.getElementById('avatar-lightbox-modal');
    if (!modal) return;
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100');
    const card = document.getElementById('avatar-lightbox-card');
    if (card) {
        card.classList.remove('scale-100');
        card.classList.add('scale-95');
    }
    document.body.style.overflow = '';
};

// 6b. Core Capability ("What I Do") Detail Modal
window._loadedDisciplines = [
    {
        indexTag: '01 // BACKEND',
        icon: 'dns',
        title: 'Backend & Distributed Systems',
        description: 'Architecting high-throughput APIs and event-driven microservices in ASP.NET Core (.NET 8/10), NestJS, Express, and Python (FastAPI) with Clean Architecture, DDD, Redis caching, and RabbitMQ queues.',
        tags: ['ASP.NET Core', 'NestJS', 'FastAPI', 'RabbitMQ', 'Redis', 'PostgreSQL']
    },
    {
        indexTag: '02 // APPLIED AI',
        icon: 'psychology',
        title: 'Applied AI & Document Tech',
        description: 'Engineering production Retrieval-Augmented Generation (RAG) search, resilient LLM API orchestration with retry/rate-limit handling, and asynchronous OCR & document processing pipelines.',
        tags: ['RAG Search', 'LLM APIs', 'OCR / Tesseract', 'LibreOffice', 'OpenSearch']
    },
    {
        indexTag: '03 // FRONTEND',
        icon: 'web',
        title: 'Full-Stack & Frontend UI',
        description: 'Shipping multi-tenant SaaS portals, real-time WebSocket chat and scheduling workflows, and responsive, accessible interfaces built with Angular, React, Next.js, and Tailwind CSS.',
        tags: ['Angular', 'React / Next.js', 'TypeScript', 'Tailwind CSS', 'WebSockets']
    },
    {
        indexTag: '04 // CLOUD & SEC',
        icon: 'cloud_done',
        title: 'Cloud, DevOps & Security',
        description: 'Deploying Docker & Kubernetes workloads across Azure, GCP, and AWS—hardened with Keycloak IAM, Cloudflare WAF, automated CI/CD, and k6/xUnit/Jest test suites.',
        tags: ['Azure / GCP', 'Docker & K8s', 'Keycloak IAM', 'Cloudflare WAF', 'CI/CD']
    }
];

window.openCompetencyModal = function(index) {
    const modal = document.getElementById('competency-detail-modal');
    const cardEl = document.getElementById('competency-modal-card');
    const contentEl = document.getElementById('competency-modal-content');
    const item = window._loadedDisciplines && window._loadedDisciplines[index];
    if (!modal || !contentEl || !item) return;

    const indexTag = item.indexTag || `0${index + 1} // CAPABILITY`;
    const icon = item.icon || 'layers';
    const rawTags = item.tags || [];
    const tagsHtml = rawTags.map(t => {
        const tagName = typeof t === 'string' ? t : (t.tagName || t.name || '');
        return `<span class="font-code-sm text-xs px-2.5 py-1 rounded bg-surface-container text-text-secondary border border-border-subtle">${tagName}</span>`;
    }).join('');

    contentEl.innerHTML = `
        <div class="pr-8 mb-4">
            <div class="flex items-center gap-2.5 mb-3">
                <div class="w-9 h-9 rounded-lg bg-surface-container border border-border-subtle flex items-center justify-center text-primary flex-shrink-0">
                    <span class="material-symbols-outlined text-[19px]">${icon}</span>
                </div>
                <span class="status-pill font-code-sm text-[11px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-md">${indexTag}</span>
            </div>
            <h3 class="font-headline-lg text-lg sm:text-xl text-text-primary font-bold leading-snug">${item.title || 'Core Capability'}</h3>
        </div>

        <div class="p-4 rounded-xl bg-surface-container border border-border-subtle mb-5">
            <p class="font-body-md text-sm text-text-secondary leading-relaxed">
                ${formatRichText(item.description || 'Production engineering capability delivered across distributed backend and full-stack systems.')}
            </p>
        </div>

        ${tagsHtml ? `
            <div class="mb-6">
                <span class="block font-code-sm text-[10px] text-text-muted uppercase tracking-widest mb-2.5">Technologies &amp; Stack</span>
                <div class="flex flex-wrap gap-1.5">
                    ${tagsHtml}
                </div>
            </div>
        ` : ''}

        <div class="flex items-center justify-between gap-3 pt-4 border-t border-border-subtle">
            <a href="portfolio" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold hover:opacity-90 transition-opacity">
                <span>Explore Works</span>
                <span aria-hidden="true">→</span>
            </a>
            <button type="button" onclick="closeCompetencyModal()" class="px-4 py-2 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary border border-border-subtle font-headline-sm text-xs transition-colors">
                Close
            </button>
        </div>
    `;

    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    if (cardEl) {
        cardEl.classList.remove('scale-95');
        cardEl.classList.add('scale-100');
    }
    document.body.style.overflow = 'hidden';
};

window.closeCompetencyModal = function() {
    const modal = document.getElementById('competency-detail-modal');
    const cardEl = document.getElementById('competency-modal-card');
    if (!modal) return;
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100');
    if (cardEl) {
        cardEl.classList.remove('scale-100');
        cardEl.classList.add('scale-95');
    }
    document.body.style.overflow = '';
};

// In-memory articles cache populated dynamically from API
window._loadedArticles = [];

window.openArticleModal = async function(idOrSlug) {
    const modalBackdrop = document.getElementById('article-detail-modal');
    const modalContentContainer = document.getElementById('article-modal-content');
    if (!modalBackdrop || !modalContentContainer) return;

    modalContentContainer.innerHTML = `
        <div class="py-16 flex flex-col items-center justify-center gap-3">
            <div class="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <span class="font-code-sm text-xs text-text-muted">Loading article details...</span>
        </div>
    `;
    modalBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    modalBackdrop.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';

    try {
        let article = null;
        if (window._loadedArticles && Array.isArray(window._loadedArticles)) {
            article = window._loadedArticles.find(a => a.id === idOrSlug || a.slug === idOrSlug);
        }

        if (!article && window.PortfolioApi) {
            try {
                article = await window.PortfolioApi.getArticleBySlug(idOrSlug);
            } catch (e) {
                // Ignore API error and fallback gracefully
            }
        }

        if (!article) throw new Error('Article details could not be found');

        const title = article.title || 'Technical Article';
        const category = article.category || 'Backend Engineering';
        const readTime = article.readTimeMinutes ? `${article.readTimeMinutes} min read` : '5 min read';
        const publicationType = article.publicationType || 'Technical Guide';
        const dateStr = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Published';
        const rawImg = article.imageUrl || 'assets/img/blog/blog-img1.png';
        const image = window.PortfolioApi ? window.PortfolioApi.formatImageUrl(rawImg) : rawImg;
        const excerpt = article.excerpt || '';
        const tags = article.tags || [];
        const tagsHtml = tags.map(t => {
            const name = typeof t === 'string' ? t : (t.tagName || t.name);
            return `<span class="font-code-sm text-xs px-2.5 py-1 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
        }).join('');

        const modalLinksHtml = (article.links && article.links.length > 0)
            ? article.links.map(l => `
                <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                    <span>${l.title || 'Open Article'}</span>
                    <span class="material-symbols-outlined text-[15px]">arrow_outward</span>
                </a>
            `).join('')
            : `
                ${article.linkedinUrl ? `
                    <a href="${article.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                        <span>Read Full Article on LinkedIn</span>
                        <span class="material-symbols-outlined text-[15px]">arrow_outward</span>
                    </a>
                ` : ''}
                ${article.twitterUrl ? `
                    <a href="${article.twitterUrl}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-headline-sm text-xs font-medium flex items-center gap-1.5 border border-border-subtle transition-colors">
                        <span>Discussion on X</span>
                        <span class="material-symbols-outlined text-[15px]">open_in_new</span>
                    </a>
                ` : ''}
            `;

        modalContentContainer.innerHTML = `
            <div class="relative w-full h-56 sm:h-72 bg-surface-container rounded-xl overflow-hidden mb-6 flex items-center justify-center border border-border-subtle">
                <img src="${image}" alt="${article.imageAlt || title}" class="w-full h-full object-cover" />
                <span class="status-pill absolute top-3.5 left-3.5 font-code-sm text-[11px] font-medium px-2.5 py-1 rounded-md">
                    ${category}
                </span>
                <span class="absolute top-3.5 right-3.5 font-code-sm text-[11px] px-2.5 py-1 rounded-md bg-surface-card/90 text-text-secondary border border-border-subtle">
                    ${readTime}
                </span>
            </div>

            <div class="flex items-center gap-2 font-code-sm text-xs text-text-muted mb-3">
                <span class="material-symbols-outlined text-[15px] text-primary">calendar_today</span>
                <span>${dateStr}</span>
                <span>·</span>
                <span class="text-primary font-medium">${publicationType}</span>
            </div>

            <h3 class="font-headline-lg text-xl sm:text-2xl text-text-primary font-bold mb-4 leading-snug">
                ${title}
            </h3>

            <div class="font-body-md text-sm sm:text-base text-text-secondary leading-relaxed mb-6 space-y-3">
                <p>${formatRichText(excerpt)}</p>
            </div>

            ${tagsHtml ? `
                <div class="mb-6">
                    <h4 class="font-code-sm text-[11px] text-text-muted uppercase tracking-widest mb-2.5 font-semibold">Core Technologies &amp; Concepts</h4>
                    <div class="flex flex-wrap gap-1.5">
                        ${tagsHtml}
                    </div>
                </div>
            ` : ''}

            <div class="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-border-subtle">
                <div class="flex flex-wrap items-center gap-2">
                    ${modalLinksHtml}
                </div>
                <button type="button" onclick="closeArticleModal()" class="px-4 py-2 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary border border-border-subtle font-headline-sm text-xs transition-colors">
                    Close
                </button>
            </div>
            ${article.footerAnnotation ? `
                <div class="mt-3 text-right">
                    <span class="font-code-sm text-[11px] text-text-muted">Reference: ${article.footerAnnotation}</span>
                </div>
            ` : ''}
        `;
    } catch (err) {
        modalContentContainer.innerHTML = `
            <div class="p-6 text-center">
                <p class="text-error font-medium mb-3">Could not load article details.</p>
                <button type="button" onclick="closeArticleModal()" class="px-4 py-2 rounded-lg bg-surface-container-high text-text-primary text-xs">Close</button>
            </div>
        `;
    }
};

window.closeArticleModal = function() {
    const modalBackdrop = document.getElementById('article-detail-modal');
    if (!modalBackdrop) return;
    modalBackdrop.classList.add('opacity-0', 'pointer-events-none');
    modalBackdrop.classList.remove('opacity-100');
    document.body.style.overflow = '';
};

// 6. Dynamic Page Hydration Modules

/** Hydrate Contact Details */
async function hydrateContactPage() {
    if (!window.PortfolioApi || !document.getElementById('contact-form')) return;
    try {
        const info = await window.PortfolioApi.getContactInfo();
        if (!info) return;

        if (info.email) {
            const emailLink = document.getElementById('contact-email-link');
            if (emailLink) {
                emailLink.href = `mailto:${info.email}`;
                emailLink.textContent = info.email;
            }
            const copyBtn = document.getElementById('contact-email-copy-btn');
            if (copyBtn) {
                copyBtn.setAttribute('onclick', `copyEmailToClipboard('${info.email}')`);
            }
            document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
                a.href = `mailto:${info.email}`;
                a.textContent = info.email;
            });
        }
        if (info.phone) {
            const phoneLink = document.getElementById('contact-phone-link');
            if (phoneLink) {
                phoneLink.href = `tel:${info.phone}`;
                phoneLink.textContent = info.phoneDisplay || info.phone;
            }
            document.querySelectorAll('a[href^="tel:"]').forEach(a => {
                a.href = `tel:${info.phone}`;
                a.textContent = info.phoneDisplay || info.phone;
            });
        }
        if (info.whatsappUrl) {
            const wa = document.getElementById('contact-whatsapp-link') || document.querySelector('a[href*="wa.me"]');
            if (wa) wa.href = info.whatsappUrl;
        }
        if (info.responseGuarantee) {
            const guaranteeEl = document.getElementById('contact-response-guarantee');
            if (guaranteeEl) {
                guaranteeEl.textContent = info.responseGuarantee;
            }
        }
        if (info.availabilityText) {
            const availBadge = document.getElementById('contact-availability-badge');
            if (availBadge) {
                availBadge.textContent = info.availabilityText;
            }
        }
        if (info.engagementScope) {
            const scopeEl = document.getElementById('contact-engagement-scope');
            if (scopeEl) {
                scopeEl.textContent = info.engagementScope;
            }
        }
    } catch (e) {
        console.debug('[Contact] Hydration deferred:', e.message);
    }
}

let cachedPortfolioProjects = null;
let currentPortfolioViewMode = localStorage.getItem('portfolio_view_mode') || 'grid';

function updatePortfolioViewButtons(mode) {
    const btnGrid = document.getElementById('btn-view-grid');
    const btnList = document.getElementById('btn-view-list');
    if (!btnGrid || !btnList) return;

    if (mode === 'list') {
        btnList.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all bg-primary-container text-on-primary-container';
        btnGrid.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all text-text-muted hover:text-text-primary';
    } else {
        btnGrid.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all bg-primary-container text-on-primary-container';
        btnList.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all text-text-muted hover:text-text-primary';
    }
}

function renderProjectsMarkup(projects, mode) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    if (mode === 'list') {
        grid.className = 'flex flex-col gap-3.5';
    } else {
        grid.className = 'grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6';
    }

    grid.innerHTML = projects.map(p => {
        const categoryClasses = (p.categorySlugs || []).join(' ') + ' all';
        const categoryAttr = (p.categorySlugs || []).join(' ') + ' all';
        const mainCategory = p.categoryBadgeText || 'Fullstack Project';
        const tags = p.tags || [];
        const projectImgUrl = p.imageUrl ? (window.PortfolioApi ? window.PortfolioApi.formatImageUrl(p.imageUrl) : p.imageUrl) : null;

        if (mode === 'list') {
            const listTagsHtml = tags.slice(0, 4).map(t => {
                const name = typeof t === 'string' ? t : t.tagName;
                return `<span class="font-code-sm text-[11px] px-2 py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
            }).join('');

            const thumbHtml = projectImgUrl ?
                `<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-lg" src="${projectImgUrl}" alt="${p.imageAlt || p.title}"/>` :
                `<span class="material-symbols-outlined text-[24px] text-primary">${p.iconKey || 'layers'}</span>`;

            return `
                <div class="project-item ${categoryClasses} machined-tile machined-tile-hover rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 group" data-category="${categoryAttr}">
                    <div class="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
                        <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-surface-container border border-border-subtle flex-shrink-0 flex items-center justify-center p-1">
                            ${thumbHtml}
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2 mb-1">
                                <span class="status-pill font-code-sm text-[10px] sm:text-[11px] px-2 py-0.5 rounded">${mainCategory}</span>
                                ${p.timeframe ? `<span class="font-code-sm text-[11px] text-text-muted">${p.timeframe}</span>` : ''}
                                ${p.clientName ? `<span class="font-code-sm text-[11px] text-text-muted truncate max-w-[140px]">· ${p.clientName}</span>` : ''}
                            </div>
                            <h3 class="font-headline-md text-base sm:text-lg text-text-primary font-bold truncate">${p.title}</h3>
                            <p class="font-body-sm text-xs sm:text-sm text-text-secondary line-clamp-1 sm:line-clamp-2 mt-0.5">
                                ${formatRichText(p.shortDescription || '')}
                            </p>
                            <div class="flex flex-wrap gap-1.5 mt-2">
                                ${listTagsHtml}
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-border-subtle flex-shrink-0 justify-end">
                        ${p.hasCaseStudy ? `
                            <button type="button" onclick="openProjectModal('${p.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold hover:opacity-90 transition-opacity">
                                <span>Case Study</span>
                                <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
                            </button>
                        ` : ''}
                        ${p.liveUrl ? `
                            <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-xs transition-colors border border-border-subtle" title="Inspect Live Deployment">
                                <span>Live</span>
                                <span class="material-symbols-outlined text-[14px]">arrow_outward</span>
                            </a>
                        ` : ''}
                        ${p.githubUrl ? `
                            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-xs transition-colors border border-border-subtle" title="Inspect Code Repository">
                                <span>GitHub</span>
                                <span class="material-symbols-outlined text-[14px]">code</span>
                            </a>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        // 2-in-a-Row Responsive Grid Card
        const gridTags = tags.slice(0, 3);
        const tagsHtml = gridTags.map(t => {
            const name = typeof t === 'string' ? t : t.tagName;
            return `<span class="font-code-sm text-[9px] sm:text-[11px] px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
        }).join('');

        const imageHtml = projectImgUrl ? 
            `<img class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" src="${projectImgUrl}" alt="${p.imageAlt || p.title}"/>` :
            `<div class="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-surface-card text-primary flex items-center justify-center border border-border-subtle"><span class="material-symbols-outlined text-[20px] sm:text-[28px]">${p.iconKey || 'layers'}</span></div>`;

        return `
            <div class="project-item ${categoryClasses} machined-tile machined-tile-hover rounded-2xl overflow-hidden flex flex-col group" data-category="${categoryAttr}">
                <div class="h-32 sm:h-48 md:h-56 overflow-hidden relative bg-surface-container border-b border-border-subtle flex items-center justify-center pt-9 pb-3 px-3 sm:pt-11 sm:pb-6 sm:px-6 md:px-8">
                    ${imageHtml}
                    <span class="status-pill absolute top-2 left-2 sm:top-3.5 sm:left-3.5 font-code-sm text-[9px] sm:text-[11px] px-2 py-0.5 rounded max-w-[calc(100%-1rem)] truncate">${mainCategory}</span>
                    ${p.timeframe ? `<span class="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 font-code-sm text-[9px] sm:text-[11px] px-2 py-0.5 rounded bg-surface-card/90 text-text-secondary border border-border-subtle hidden xs:inline-flex">${p.timeframe}</span>` : ''}
                </div>
                <div class="p-3.5 sm:p-5 md:p-6 flex flex-col flex-grow">
                    <div class="flex items-center justify-between mb-1 sm:mb-2">
                        <h2 class="font-headline-md text-xs sm:text-base md:text-lg text-text-primary font-bold line-clamp-2 min-h-[2rem] sm:min-h-[2.4rem] flex items-center">${p.title}</h2>
                    </div>
                    <p class="font-body-md text-[11px] sm:text-xs md:text-sm text-text-secondary mb-2.5 sm:mb-4 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3">
                        ${formatRichText(p.shortDescription || '')}
                    </p>
                    <div class="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-5">
                        ${tagsHtml}
                    </div>
                    <div class="mt-auto pt-2.5 sm:pt-4 flex flex-wrap items-center justify-between gap-1.5 sm:gap-3 border-t border-border-subtle">
                        <div class="flex items-center gap-1 sm:gap-2">
                            ${p.hasCaseStudy ? `
                                <button type="button" onclick="openProjectModal('${p.id}')" class="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-[10px] sm:text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
                                    <span>Case Study</span>
                                    <span class="material-symbols-outlined text-[12px] sm:text-[14px]">arrow_forward</span>
                                </button>
                            ` : ''}
                            ${p.liveUrl ? `
                                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-[10px] sm:text-xs transition-colors border border-border-subtle" title="Inspect Live Deployment">
                                    <span>Live</span>
                                    <span class="material-symbols-outlined text-[12px] sm:text-[13px]">arrow_outward</span>
                                </a>
                            ` : ''}
                            ${p.githubUrl ? `
                                <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-[10px] sm:text-xs transition-colors border border-border-subtle" title="Inspect Code Repository">
                                    <span>GitHub</span>
                                    <span class="material-symbols-outlined text-[12px] sm:text-[13px]">code</span>
                                </a>
                            ` : ''}
                        </div>
                        <span class="font-code-sm text-[10px] sm:text-[11px] text-text-muted truncate max-w-[80px] sm:max-w-none">${p.clientName || 'Production'}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    initProjectFilters();
}

/** Hydrate Featured Works / Portfolio Grid */
async function hydratePortfolioPage() {
    const grid = document.getElementById('projects-grid');
    if (!window.PortfolioApi || !grid) return;
    try {
        const data = await window.PortfolioApi.getProjects();
        if (!data || !data.projects || !data.projects.length) {
            grid.innerHTML = `
                <div class="col-span-2 py-16 px-6 text-center machined-tile rounded-2xl">
                    <div class="w-14 h-14 rounded-xl bg-surface-container text-primary mx-auto mb-4 flex items-center justify-center border border-border-subtle">
                        <span class="material-symbols-outlined text-[28px]">folder_open</span>
                    </div>
                    <h3 class="font-headline-md text-xl text-text-primary font-bold mb-2">No Projects Published Yet</h3>
                    <p class="font-body-md text-sm text-text-secondary max-w-md mx-auto mb-6">
                        Projects and case studies are currently being curated. Check back shortly or explore my live repositories directly on GitHub.
                    </p>
                    <a href="https://github.com/Adejorooluwatobi" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold hover:opacity-90 transition-opacity">
                        <span>Explore GitHub Profile</span>
                        <span class="material-symbols-outlined text-[16px]">arrow_outward</span>
                    </a>
                </div>
            `;
            return;
        }

        cachedPortfolioProjects = data.projects;

        // Dynamic Category Filter Pills from backend categories
        const filterContainer = document.getElementById('project-categories-filter');
        if (filterContainer && data.categories && Array.isArray(data.categories) && data.categories.length) {
            const extraCats = data.categories.filter(c => c.slug !== 'all' && c.slug !== '');
            let pillsHtml = `
                <button type="button" class="project-filter-btn px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-code-sm text-xs font-semibold transition-all border border-transparent" data-filter="all">All</button>
            `;
            extraCats.forEach(c => {
                pillsHtml += `
                    <button type="button" class="project-filter-btn px-3 py-1.5 rounded-lg bg-surface-card text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-xs transition-all border border-border-subtle" data-filter="${c.slug}">${c.label}</button>
                `;
            });
            filterContainer.innerHTML = pillsHtml;
        }

        // Initialize View Mode Buttons
        updatePortfolioViewButtons(currentPortfolioViewMode);
        const btnGrid = document.getElementById('btn-view-grid');
        const btnList = document.getElementById('btn-view-list');
        if (btnGrid) {
            btnGrid.onclick = () => {
                if (currentPortfolioViewMode === 'grid') return;
                currentPortfolioViewMode = 'grid';
                localStorage.setItem('portfolio_view_mode', 'grid');
                updatePortfolioViewButtons('grid');
                if (cachedPortfolioProjects) renderProjectsMarkup(cachedPortfolioProjects, 'grid');
            };
        }
        if (btnList) {
            btnList.onclick = () => {
                if (currentPortfolioViewMode === 'list') return;
                currentPortfolioViewMode = 'list';
                localStorage.setItem('portfolio_view_mode', 'list');
                updatePortfolioViewButtons('list');
                if (cachedPortfolioProjects) renderProjectsMarkup(cachedPortfolioProjects, 'list');
            };
        }

        renderProjectsMarkup(cachedPortfolioProjects, currentPortfolioViewMode);
    } catch (e) {
        console.warn('[Portfolio] Failed to load projects:', e.message);
        grid.innerHTML = `
            <div class="col-span-2 py-14 px-6 text-center machined-tile rounded-2xl border-error/30">
                <div class="w-14 h-14 rounded-xl bg-error/10 text-error mx-auto mb-4 flex items-center justify-center border border-error/20">
                    <span class="material-symbols-outlined text-[26px]">cloud_off</span>
                </div>
                <h3 class="font-headline-md text-lg text-text-primary font-bold mb-2">Unable to Connect to Cloud Backend</h3>
                <p class="font-body-md text-sm text-text-secondary max-w-md mx-auto mb-5">
                    The backend server may be waking up from free-tier cold standby or temporarily unreachable.
                </p>
                <button type="button" onclick="hydratePortfolioPage()" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container hover:opacity-90 font-headline-sm text-xs font-semibold transition-opacity">
                    <span class="material-symbols-outlined text-[16px]">refresh</span>
                    <span>Retry Connection</span>
                </button>
            </div>
        `;
    }
}

let currentArticlesViewMode = localStorage.getItem('articles_view_mode') || 'grid';

function updateArticlesViewButtons(mode) {
    const btnGrid = document.getElementById('btn-articles-grid');
    const btnList = document.getElementById('btn-articles-list');
    if (!btnGrid || !btnList) return;

    if (mode === 'list') {
        btnList.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all bg-primary-container text-on-primary-container';
        btnGrid.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all text-text-muted hover:text-text-primary';
    } else {
        btnGrid.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all bg-primary-container text-on-primary-container';
        btnList.className = 'view-mode-btn px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all text-text-muted hover:text-text-primary';
    }
}

function renderArticlesMarkup(articles, mode) {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;

    if (mode === 'list') {
        grid.className = 'flex flex-col gap-3.5';
    } else {
        grid.className = 'grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6';
    }

    grid.innerHTML = articles.map(a => {
        const tags = a.tags || [];
        const dateStr = a.publishedAt ? new Date(a.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Published';
        const readTime = a.readTimeMinutes ? `${a.readTimeMinutes} min read` : '5 min read';
        const rawArticleImg = a.imageUrl || 'assets/img/blog/blog-img1.png';
        const image = window.PortfolioApi ? window.PortfolioApi.formatImageUrl(rawArticleImg) : rawArticleImg;

        const linksHtml = (a.links && a.links.length > 0)
            ? a.links.map(l => `
                <a class="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-[10px] sm:text-xs font-medium transition-colors border border-border-subtle" href="${l.url}" rel="noopener noreferrer" target="_blank">
                    <span>${l.title || 'Link'}</span>
                    <span class="material-symbols-outlined text-[12px] sm:text-[13px]">arrow_outward</span>
                </a>
            `).join('')
            : `
                ${a.linkedinUrl ? `
                    <a class="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-[10px] sm:text-xs font-medium transition-colors border border-border-subtle" href="${a.linkedinUrl}" rel="noopener noreferrer" target="_blank">
                        <span>LinkedIn</span>
                        <span class="material-symbols-outlined text-[12px] sm:text-[13px]">arrow_outward</span>
                    </a>
                ` : ''}
                ${a.twitterUrl ? `
                    <a class="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-surface-container text-text-secondary hover:text-text-primary hover:border-border-strong font-code-sm text-[10px] sm:text-xs transition-colors border border-border-subtle" href="${a.twitterUrl}" rel="noopener noreferrer" target="_blank" title="Discussion">
                        <span>X / Thread</span>
                    </a>
                ` : ''}
            `;

        if (mode === 'list') {
            const listTagsHtml = tags.slice(0, 4).map(t => {
                const name = typeof t === 'string' ? t : (t.tagName || t.name);
                return `<span class="font-code-sm text-[11px] px-2 py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
            }).join('');

            return `
                <article class="article-item machined-tile machined-tile-hover rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                    <div class="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
                        <div onclick="openArticleModal('${a.id}')" class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-surface-container border border-border-subtle flex-shrink-0 cursor-pointer">
                            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="${image}" alt="${a.imageAlt || a.title}"/>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2 mb-1">
                                <span class="status-pill font-code-sm text-[10px] sm:text-[11px] px-2 py-0.5 rounded">${a.category || 'Engineering'}</span>
                                <span class="font-code-sm text-[11px] text-text-muted">${readTime}</span>
                                <span class="font-code-sm text-[11px] text-text-muted">· ${dateStr}</span>
                            </div>
                            <h2 onclick="openArticleModal('${a.id}')" class="font-headline-md text-base sm:text-lg text-text-primary font-bold truncate cursor-pointer hover:text-primary transition-colors">
                                ${a.title}
                            </h2>
                            <p class="font-body-sm text-xs sm:text-sm text-text-secondary line-clamp-1 sm:line-clamp-2 mt-0.5">
                                ${formatRichText(a.excerpt || '')}
                            </p>
                            <div class="flex flex-wrap gap-1.5 mt-2">
                                ${listTagsHtml}
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-border-subtle flex-shrink-0 justify-end">
                        <button type="button" onclick="openArticleModal('${a.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-xs font-semibold hover:opacity-90 transition-opacity">
                            <span>Details</span>
                            <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
                        </button>
                        ${linksHtml}
                    </div>
                </article>
            `;
        }

        // 2-in-a-Row Responsive Grid Card
        const gridTags = tags.slice(0, 3);
        const tagsHtml = gridTags.map(t => {
            const name = typeof t === 'string' ? t : (t.tagName || t.name);
            return `<span class="font-code-sm text-[9px] sm:text-[11px] px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
        }).join('');

        return `
            <article class="machined-tile machined-tile-hover rounded-2xl overflow-hidden flex flex-col group">
                <div onclick="openArticleModal('${a.id}')" class="h-32 sm:h-44 md:h-56 overflow-hidden relative bg-surface-container border-b border-border-subtle cursor-pointer">
                    <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${image}" alt="${a.imageAlt || a.title}"/>
                    <span class="status-pill absolute top-2 left-2 sm:top-3.5 sm:left-3.5 font-code-sm text-[9px] sm:text-[11px] px-2 py-0.5 rounded">${a.category || 'Engineering'}</span>
                    <span class="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 font-code-sm text-[9px] sm:text-[11px] px-2 py-0.5 rounded bg-surface-card/90 text-text-secondary border border-border-subtle hidden xs:inline-flex">${readTime}</span>
                </div>
                <div class="p-3.5 sm:p-5 md:p-6 flex flex-col flex-grow">
                    <div class="flex items-center gap-1.5 font-code-sm text-[10px] sm:text-xs text-text-muted mb-1.5">
                        <span>${dateStr}</span>
                        <span>·</span>
                        <span class="text-primary font-medium truncate max-w-[120px] sm:max-w-none">${a.publicationType || 'Technical Guide'}</span>
                    </div>
                    <h2 onclick="openArticleModal('${a.id}')" class="font-headline-md text-xs sm:text-base md:text-lg text-text-primary font-bold mb-1.5 sm:mb-2.5 cursor-pointer hover:text-primary transition-colors line-clamp-2 min-h-[2rem] sm:min-h-[2.4rem] flex items-center">
                        ${a.title}
                    </h2>
                    <p class="font-body-md text-[11px] sm:text-xs md:text-sm text-text-secondary mb-2.5 sm:mb-5 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3">
                        ${formatRichText(a.excerpt || '')}
                    </p>
                    <div class="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-5">
                        ${tagsHtml}
                    </div>
                    <div class="mt-auto pt-2.5 sm:pt-4 flex flex-wrap items-center justify-between gap-1.5 sm:gap-3 border-t border-border-subtle">
                        <div class="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <button type="button" onclick="openArticleModal('${a.id}')" class="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-[10px] sm:text-xs font-semibold hover:opacity-90 transition-opacity">
                                <span>Details</span>
                                <span class="material-symbols-outlined text-[12px] sm:text-[14px]">arrow_forward</span>
                            </button>
                            ${linksHtml}
                        </div>
                        <span class="font-code-sm text-[10px] sm:text-[11px] text-text-muted truncate max-w-[90px] sm:max-w-none">${a.footerAnnotation || 'Oluwatobi Adejoro'}</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/** Hydrate Articles & Publications Grid */
async function hydrateArticlesPage() {
    const grid = document.getElementById('articles-grid');
    if (!window.PortfolioApi || !grid) return;
    try {
        let articles = await window.PortfolioApi.getArticles();
        if (articles && articles.value && Array.isArray(articles.value)) articles = articles.value;

        if (!Array.isArray(articles) || !articles.length) {
            grid.innerHTML = `
                <div class="col-span-2 py-16 px-6 text-center machined-tile rounded-2xl">
                    <div class="w-14 h-14 rounded-xl bg-surface-container text-primary mx-auto mb-4 flex items-center justify-center border border-border-subtle">
                        <span class="material-symbols-outlined text-[28px]">article</span>
                    </div>
                    <h3 class="font-headline-md text-xl text-text-primary font-bold mb-2">No Articles Published Yet</h3>
                    <p class="font-body-md text-sm text-text-secondary max-w-md mx-auto mb-6">
                        Technical articles and architecture guides are currently being prepared. Check back shortly for new publications.
                    </p>
                </div>
            `;
            return;
        }

        // Store articles in memory for instant modal viewing & view switching
        window._loadedArticles = articles;

        // Initialize Articles View Mode Buttons
        updateArticlesViewButtons(currentArticlesViewMode);
        const btnGrid = document.getElementById('btn-articles-grid');
        const btnList = document.getElementById('btn-articles-list');
        if (btnGrid) {
            btnGrid.onclick = () => {
                if (currentArticlesViewMode === 'grid') return;
                currentArticlesViewMode = 'grid';
                localStorage.setItem('articles_view_mode', 'grid');
                updateArticlesViewButtons('grid');
                if (window._loadedArticles) renderArticlesMarkup(window._loadedArticles, 'grid');
            };
        }
        if (btnList) {
            btnList.onclick = () => {
                if (currentArticlesViewMode === 'list') return;
                currentArticlesViewMode = 'list';
                localStorage.setItem('articles_view_mode', 'list');
                updateArticlesViewButtons('list');
                if (window._loadedArticles) renderArticlesMarkup(window._loadedArticles, 'list');
            };
        }

        renderArticlesMarkup(articles, currentArticlesViewMode);
    } catch (e) {
        console.warn('[Articles] Failed to load articles:', e.message);
        grid.innerHTML = `
            <div class="col-span-2 py-14 px-6 text-center machined-tile rounded-2xl border-error/30">
                <div class="w-14 h-14 rounded-xl bg-error/10 text-error mx-auto mb-4 flex items-center justify-center border border-error/20">
                    <span class="material-symbols-outlined text-[26px]">cloud_off</span>
                </div>
                <h3 class="font-headline-md text-lg text-text-primary font-bold mb-2">Unable to Connect to Cloud Backend</h3>
                <p class="font-body-md text-sm text-text-secondary max-w-md mx-auto mb-5">
                    The backend server may be waking up from free-tier cold standby or temporarily unreachable.
                </p>
                <button type="button" onclick="hydrateArticlesPage()" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container hover:opacity-90 font-headline-sm text-xs font-semibold transition-opacity">
                    <span class="material-symbols-outlined text-[16px]">refresh</span>
                    <span>Retry Connection</span>
                </button>
            </div>
        `;
    }
}

/** Hydrate Resume, Experience & Skills */
async function hydrateResumePage() {
    const timeline = document.getElementById('experience-timeline');
    const skillsGrid = document.getElementById('skills-matrix');
    if (!window.PortfolioApi || (!timeline && !skillsGrid)) return;

    try {
        const resume = await window.PortfolioApi.getResume();
        if (!resume) return;

        // 0. Dynamic CV Download Link
        if (resume.cvFileUrl) {
            const formattedCv = window.PortfolioApi ? window.PortfolioApi.formatImageUrl(resume.cvFileUrl) : resume.cvFileUrl;
            const cvBtns = document.querySelectorAll('a[data-cv-download="true"], a.download-cv-btn');
            cvBtns.forEach(btn => {
                btn.setAttribute('href', formattedCv);
                btn.setAttribute('target', '_blank');
                btn.setAttribute('rel', 'noopener noreferrer');
                if (resume.cvDownloadName) {
                    btn.setAttribute('download', resume.cvDownloadName);
                }
            });
        }

        // 1. Work Experience Timeline
        if (timeline && resume.experiences && resume.experiences.length) {
            timeline.innerHTML = resume.experiences.map((exp, idx) => {
                const dotColor = idx === 0
                    ? 'bg-primary ring-4 ring-surface'
                    : (idx === 1 ? 'bg-primary/70 ring-4 ring-surface' : 'bg-text-muted ring-4 ring-surface');
                const dateBadgeClass = idx === 0
                    ? 'status-pill font-code-sm text-[11px] font-medium px-2.5 py-0.5 rounded-md w-fit flex-shrink-0'
                    : 'font-code-sm text-[11px] text-text-secondary px-2.5 py-0.5 rounded-md bg-surface-container border border-border-subtle w-fit flex-shrink-0';
                const techs = exp.technologies || [];
                const techsHtml = techs.map(t => {
                    const name = typeof t === 'string' ? t : t.name;
                    return `<span class="font-code-sm text-[11px] px-2 py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${name}</span>`;
                }).join('');

                const jobTitle = exp.jobTitle || exp.roleTitle || 'Software Engineer';
                const timeframe = exp.dateRange || exp.timeframe || '';
                const desc = exp.description || exp.summaryDescription || '';

                return `
                    <div class="relative">
                        <div class="absolute -left-[25px] sm:-left-[29px] top-6 w-2.5 h-2.5 rounded-full ${dotColor}"></div>
                        <div class="machined-tile machined-tile-hover rounded-2xl p-5 sm:p-6">
                            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                                <div>
                                    <h3 class="font-headline-sm text-base sm:text-lg text-text-primary font-semibold">${jobTitle}</h3>
                                    <span class="font-code-sm text-xs text-text-muted block mt-0.5">${exp.companyName} · ${exp.employmentType || 'Full-Time'}</span>
                                </div>
                                <span class="${dateBadgeClass}">${timeframe}</span>
                            </div>
                            <p class="font-body-md text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                                ${formatRichText(desc)}
                            </p>
                            <div class="flex flex-wrap gap-1.5">
                                ${techsHtml}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // 2. Skills Matrix
        if (skillsGrid && resume.skillCategories && resume.skillCategories.length) {
            skillsGrid.innerHTML = resume.skillCategories.map(cat => {
                const allSkills = cat.skills || cat.items || [];
                const primarySkills = allSkills.filter(s => s.proficiencyPercent != null && s.proficiencyPercent > 0 && s.isPrimary !== false);
                const secondarySkills = allSkills.filter(s => s.proficiencyPercent == null || s.proficiencyPercent <= 0 || s.isPrimary === false);
                const icon = cat.icon || cat.iconKey || 'terminal';

                const secondaryHtml = secondarySkills.length ? `
                    <div class="mt-auto pt-4 mt-5 border-t border-border-subtle flex flex-wrap gap-1.5">
                        ${secondarySkills.map(s => `<span class="font-code-sm text-[11px] px-2 py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${s.name}</span>`).join('')}
                    </div>
                ` : '';

                return `
                    <div class="machined-tile machined-tile-hover rounded-2xl p-5 flex flex-col">
                        <div class="flex items-center justify-between mb-5">
                            <div>
                                <h3 class="font-headline-sm text-sm sm:text-base text-text-primary font-semibold">${cat.title}</h3>
                                <span class="font-code-sm text-[11px] text-text-muted">${cat.subtitle || 'Production Ecosystem'}</span>
                            </div>
                            <span class="material-symbols-outlined text-[18px] text-primary">${icon}</span>
                        </div>
                        <div class="space-y-3.5">
                            ${primarySkills.map(s => `
                                <div>
                                    <div class="flex justify-between font-code-sm text-xs mb-1">
                                        <span class="text-text-secondary">${s.name}</span>
                                        <span class="text-text-primary font-semibold">${s.proficiencyPercent}%</span>
                                    </div>
                                    <div class="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
                                        <div class="h-full bg-primary rounded-full" style="width: ${s.proficiencyPercent}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        ${secondaryHtml}
                    </div>
                `;
            }).join('');
        }
    } catch (e) {
        console.debug('[Resume] Hydration deferred:', e.message);
    }
}

/** Hydrate Home Page Track Record (top 3 roles from Resume API) */
async function hydrateHomeTrackRecord() {
    const listEl = document.getElementById('home-track-record-list');
    if (!window.PortfolioApi || !listEl) return;

    try {
        const resume = await window.PortfolioApi.getResume();
        if (!resume || !Array.isArray(resume.experiences) || !resume.experiences.length) return;

        const topRoles = resume.experiences.slice(0, 3);
        listEl.innerHTML = topRoles.map(exp => {
            const jobTitle = exp.jobTitle || exp.roleTitle || 'Software Engineer';
            const company = exp.companyName || 'Engineering Team';
            const timeframe = exp.dateRange || exp.timeframe || '';
            const typeLabel = exp.employmentType || 'Remote';
            const rawDesc = (exp.description || exp.summaryDescription || '')
                .replace(/\*\*/g, '')
                .replace(/[`~*_\\]/g, '')
                .replace(/^[\s•\-]+/gm, '')
                .replace(/\s+/g, ' ')
                .trim();
            const shortSummary = rawDesc.length > 115 ? `${rawDesc.slice(0, 112).trim()}…` : rawDesc;

            return `
                <a href="resume#experience" class="px-5 sm:px-6 py-4 flex items-start justify-between gap-4 hover:bg-surface-container/50 transition-colors group">
                    <div class="min-w-0">
                        <h3 class="font-headline-sm text-sm text-text-primary font-semibold group-hover:text-primary transition-colors">
                            ${company} <span class="text-text-muted font-normal">— ${jobTitle}</span>
                        </h3>
                        <p class="font-body-sm text-xs text-text-secondary mt-1 line-clamp-1">
                            ${shortSummary}
                        </p>
                    </div>
                    <div class="text-right flex-shrink-0 font-code-sm text-[11px]">
                        <div class="text-text-secondary">${timeframe}</div>
                        <div class="text-text-muted mt-0.5">${typeLabel}</div>
                    </div>
                </a>
            `;
        }).join('');
    } catch (e) {
        console.debug('[Home Track Record] Hydration deferred:', e.message);
    }
}

/** Living Interactive System Architecture Display (Home Page Right Bento Tile) */
function initSystemArchitectureDisplay() {
    const widget = document.getElementById('arch-display-widget');
    if (!widget || widget.dataset.archInit === '1') return;
    widget.dataset.archInit = '1';

    const stages = ['gateway', 'services', 'queue', 'rag'];
    const nodeMap = {};
    stages.forEach(s => {
        const btn = widget.querySelector(`[data-arch-stage="${s}"]`);
        if (btn) nodeMap[s] = btn;
    });

    const readoutEl = document.getElementById('arch-telemetry-readout');
    const hintEl = document.getElementById('arch-stage-hint');
    const resetBtn = document.getElementById('arch-reset-btn');
    const burstBtn = document.getElementById('arch-burst-btn');
    const traceEl = document.getElementById('arch-trace-ticker');
    const traceBadgeEl = document.getElementById('arch-trace-badge');

    const STAGE_SPECS = {
        default: {
            label: 'Click any node to inspect stage',
            html: `
                <span><strong class="text-primary font-semibold">15–85ms</strong> median</span>
                <span class="opacity-40">·</span>
                <span><strong class="text-primary font-semibold">80–90</strong> req/s</span>
                <span class="opacity-40">·</span>
                <span><strong class="text-primary font-semibold">0</strong> 5xx</span>
            `
        },
        gateway: {
            label: 'Locked: API Gateway (click again to resume)',
            html: `
                <span><strong class="text-tertiary font-semibold">Cloudflare WAF</strong></span>
                <span class="opacity-40">·</span>
                <span>Keycloak SSO/IAM</span>
                <span class="opacity-40">·</span>
                <span><strong class="text-primary font-semibold">600</strong> req/min</span>
            `
        },
        services: {
            label: 'Locked: .NET / FastAPI Services (click again to resume)',
            html: `
                <span><strong class="text-primary font-semibold">.NET 10</strong> · NestJS · FastAPI</span>
                <span class="opacity-40">·</span>
                <span>Redis <strong class="text-primary font-semibold">15–85ms</strong></span>
            `
        },
        queue: {
            label: 'Locked: RabbitMQ Event Bus (click again to resume)',
            html: `
                <span><strong class="text-primary font-semibold">RabbitMQ</strong> async PDF/DOCX &amp; OCR</span>
                <span class="opacity-40">·</span>
                <span>Zero blocking · Retries</span>
            `
        },
        rag: {
            label: 'Locked: RAG & OCR Pipeline (click again to resume)',
            html: `
                <span><strong class="text-tertiary font-semibold">Tesseract OCR</strong> · OpenSearch RAG</span>
                <span class="opacity-40">·</span>
                <span><strong class="text-primary font-semibold">1,500+</strong> legal docs</span>
            `
        }
    };

    const TRACE_EVENTS = [
        'POST /api/phil/draft → <span class="text-primary">200 OK</span> · 28ms',
        'PUB ocr.extract.pdf → <span class="text-primary">ACK</span> · 16ms',
        'GET /api/retrieve/rag → <span class="text-primary">200 OK</span> · 43ms',
        'GET /api/wallet/ledger → <span class="text-primary">200 OK</span> · 22ms',
        'AUTH keycloak.verify → <span class="text-primary">200 OK</span> · 19ms'
    ];

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let selectedStage = null;
    let pulseIndex = 0;
    let traceIndex = 0;
    let burstActive = false;

    function clearPulse() {
        stages.forEach(s => nodeMap[s]?.classList.remove('is-pulse'));
    }

    function applyReadout(key) {
        const spec = STAGE_SPECS[key] || STAGE_SPECS.default;
        if (readoutEl) readoutEl.innerHTML = spec.html;
        if (hintEl) hintEl.textContent = spec.label;
        if (resetBtn) {
            if (key === 'default') resetBtn.classList.add('hidden');
            else resetBtn.classList.remove('hidden');
        }
    }

    function selectStage(stageKey) {
        if (selectedStage === stageKey) {
            selectedStage = null;
            stages.forEach(s => nodeMap[s]?.classList.remove('is-selected'));
            applyReadout('default');
            return;
        }
        selectedStage = stageKey;
        clearPulse();
        stages.forEach(s => {
            if (!nodeMap[s]) return;
            if (s === stageKey) nodeMap[s].classList.add('is-selected');
            else nodeMap[s].classList.remove('is-selected');
        });
        applyReadout(stageKey);
    }

    stages.forEach(s => {
        const btn = nodeMap[s];
        if (!btn) return;
        btn.addEventListener('click', () => selectStage(s));
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            selectedStage = null;
            stages.forEach(s => nodeMap[s]?.classList.remove('is-selected'));
            applyReadout('default');
        });
    }

    // Auto-pulse through the 4 stages sequentially (paused while a stage is manually locked or during burst)
    if (!prefersReducedMotion) {
        setInterval(() => {
            if (selectedStage || burstActive) return;
            clearPulse();
            const current = stages[pulseIndex % stages.length];
            nodeMap[current]?.classList.add('is-pulse');
            pulseIndex = (pulseIndex + 1) % stages.length;
        }, 1800);
    }

    // Live trace console ticker
    if (traceEl) {
        setInterval(() => {
            if (burstActive) return;
            traceIndex = (traceIndex + 1) % TRACE_EVENTS.length;
            traceEl.innerHTML = TRACE_EVENTS[traceIndex];
            traceEl.classList.remove('arch-trace-enter');
            void traceEl.offsetWidth;
            traceEl.classList.add('arch-trace-enter');
        }, 3200);
    }

    // Interactive k6 Burst Load Simulator
    if (burstBtn) {
        burstBtn.addEventListener('click', () => {
            if (burstActive) return;
            burstActive = true;
            widget.classList.add('arch-is-burst');
            burstBtn.classList.add('text-primary', 'border-border-accent');
            if (traceBadgeEl) {
                traceBadgeEl.textContent = 'burst active';
                traceBadgeEl.classList.add('text-primary');
            }
            if (readoutEl) {
                readoutEl.innerHTML = `
                    <span><strong class="text-primary font-semibold">88 req/s</strong> burst</span>
                    <span class="opacity-40">·</span>
                    <span><strong class="text-tertiary font-semibold">31ms</strong> p50</span>
                    <span class="opacity-40">·</span>
                    <span><strong class="text-primary font-semibold">0</strong> 5xx</span>
                `;
            }
            if (traceEl) {
                traceEl.innerHTML = 'K6 BURST [88 rps] → <span class="text-primary">200 OK · 0 errors</span>';
                traceEl.classList.remove('arch-trace-enter');
                void traceEl.offsetWidth;
                traceEl.classList.add('arch-trace-enter');
            }

            // Rapidly cascade highlight across all 4 pipeline stages
            let step = 0;
            const cascadeTimer = setInterval(() => {
                clearPulse();
                const stageKey = stages[step % stages.length];
                nodeMap[stageKey]?.classList.add('is-pulse');
                step++;
            }, 300);

            setTimeout(() => {
                clearInterval(cascadeTimer);
                clearPulse();
                widget.classList.remove('arch-is-burst');
                burstBtn.classList.remove('text-primary', 'border-border-accent');
                if (traceBadgeEl) {
                    traceBadgeEl.textContent = 'k6 verified';
                    traceBadgeEl.classList.remove('text-primary');
                }
                burstActive = false;
                applyReadout(selectedStage || 'default');
            }, 2600);
        });
    }
}

/** Hydrate Index / Home Page */
async function hydrateHomePage() {
    const heroHeadline = document.getElementById('hero-headline');
    if (!window.PortfolioApi || !heroHeadline) return;

    try {
        const [heroRes, profileRes] = await Promise.all([
            window.PortfolioApi.getHero().catch(() => null),
            window.PortfolioApi.getProfile().catch(() => null)
        ]);

        const hero = heroRes || profileRes?.hero;
        const profile = profileRes?.profile || profileRes;

        if (hero) {
            if (hero.headline) heroHeadline.innerHTML = formatRichText(hero.headline);
            if (hero.categoryBadgeText) {
                const badge = document.getElementById('hero-badge-text');
                if (badge) badge.textContent = hero.categoryBadgeText;
            }
            if (hero.bioLead) {
                const lead = document.getElementById('hero-bio-lead');
                if (lead) lead.innerHTML = formatRichText(hero.bioLead);
            }
            if (hero.bioFrontend) {
                const fe = document.getElementById('hero-bio-frontend');
                if (fe) fe.innerHTML = formatRichText(hero.bioFrontend);
            }
            if (hero.bioBackend) {
                const be = document.getElementById('hero-bio-backend');
                if (be) be.innerHTML = formatRichText(hero.bioBackend);
            }
            if (hero.primaryCtaUrl) {
                const pCta = document.getElementById('hero-primary-cta');
                if (pCta) pCta.setAttribute('href', hero.primaryCtaUrl);
            }
            if (hero.secondaryCtaUrl) {
                const sCta = document.getElementById('hero-secondary-cta');
                if (sCta) sCta.setAttribute('href', hero.secondaryCtaUrl);
            }
        }

        if (profile) {
            // 1. Developer Identity Card
            if (profile.fullName) {
                const nameEl = document.getElementById('hero-full-name');
                if (nameEl) nameEl.textContent = profile.fullName;

                const initials = typeof window.getInitialsFromName === 'function'
                    ? window.getInitialsFromName(profile.fullName)
                    : (() => {
                        const p = profile.fullName.trim().split(/\s+/).filter(Boolean);
                        return p.length === 1 ? p[0].slice(0, 2).toUpperCase() : (p[0][0] + p[1][0]).toUpperCase();
                    })();

                if (typeof window.setPortfolioFavicon === 'function') {
                    window.setPortfolioFavicon(initials);
                }

                const brandEl = document.getElementById('header-brand-name');
                if (brandEl) brandEl.textContent = profile.fullName;

                const currentTitle = document.title;
                const rolePart = currentTitle.includes('—') ? currentTitle.split('—')[1] : (profile.primaryTitle || 'Senior Software Engineer');
                document.title = `${profile.fullName} — ${rolePart.trim()}`;
            }
            if (profile.primaryTitle) {
                const titleEl = document.getElementById('hero-primary-title');
                if (titleEl) titleEl.textContent = profile.primaryTitle;
            }
            const avatarUrl = profile.avatarImageUrl ? (window.PortfolioApi ? window.PortfolioApi.formatImageUrl(profile.avatarImageUrl) : profile.avatarImageUrl) : null;
            const heroAvatarEl = document.getElementById('hero-avatar');
            const heroFallbackEl = document.getElementById('hero-avatar-fallback');
            if (heroAvatarEl && avatarUrl) {
                heroAvatarEl.src = avatarUrl;
                heroAvatarEl.style.display = 'block';
                if (heroFallbackEl) heroFallbackEl.style.display = 'none';
                if (profile.avatarAltText || profile.fullName) {
                    heroAvatarEl.alt = profile.avatarAltText || `${profile.fullName} - Photo`;
                }
            }

            const sidebarAvatarEl = document.getElementById('sidebar-avatar');
            const sidebarFallbackEl = document.getElementById('sidebar-avatar-fallback');
            if (sidebarAvatarEl && avatarUrl) {
                sidebarAvatarEl.src = avatarUrl;
                sidebarAvatarEl.style.display = 'block';
                if (sidebarFallbackEl) sidebarFallbackEl.style.display = 'none';
            }
            if (profile.locationDisplay || profile.location) {
                const locEl = document.getElementById('hero-developer-location');
                if (locEl) locEl.textContent = profile.locationDisplay || profile.location;
            }
            if (profile.employmentStatus) {
                const statusEl = document.getElementById('hero-developer-status');
                if (statusEl) statusEl.textContent = profile.employmentStatus;
            }
            if (profile.responseTime) {
                const respEl = document.getElementById('hero-developer-response');
                if (respEl) respEl.textContent = profile.responseTime;
            }

            // 2. Metrics counters
            if (profile.yearsExperience) {
                const expEl = document.getElementById('metric-years-experience');
                if (expEl) expEl.innerHTML = `${profile.yearsExperience}+ <span class="text-text-muted font-normal">Yrs</span>`;
            }
            if (profile.projectsCompleted) {
                const projEl = document.getElementById('metric-projects-completed');
                if (projEl) projEl.innerHTML = `${profile.projectsCompleted}+ <span class="text-text-muted font-normal">Systems</span>`;
            }

            // 3. Core Capabilities (Clickable Flush 2x2 Machined Hairline Matrix)
            if (profile.disciplineCards && Array.isArray(profile.disciplineCards) && profile.disciplineCards.length > 0) {
                const compContainer = document.getElementById('competencies-container');
                if (compContainer) {
                    const cards = profile.disciplineCards.slice(0, 4);
                    window._loadedDisciplines = cards;
                    const total = cards.length;
                    compContainer.innerHTML = cards.map((card, idx) => {
                        const isLeftCol = idx % 2 === 0;
                        const isNotLastRow = idx < total - (total % 2 === 0 ? 2 : 1);
                        const borderClasses = `${isLeftCol ? 'border-r' : ''} ${isNotLastRow ? 'border-b' : ''} border-border-subtle`;
                        const indexLabel = card.indexTag || `0${idx + 1} // STACK`;

                        const rawTags = card.tags || [];
                        const tagsHtml = rawTags.slice(0, 4).map(t => {
                            const tagName = typeof t === 'string' ? t : (t.tagName || '');
                            return `<span class="font-code-sm text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-surface-container text-text-secondary border border-border-subtle">${tagName}</span>`;
                        }).join('');

                        return `
                            <button type="button" onclick="openCompetencyModal(${idx})" class="p-4 sm:p-5 ${borderClasses} flex flex-col justify-between text-left hover:bg-surface-container/50 transition-colors group">
                                <div class="w-full">
                                    <div class="flex items-center justify-between gap-2 mb-1.5">
                                        <span class="font-code-sm text-[10px] text-text-muted uppercase tracking-wider truncate">${indexLabel}</span>
                                        <span class="font-code-sm text-[11px] text-text-muted group-hover:text-primary transition-colors flex-shrink-0">↗</span>
                                    </div>
                                    <h3 class="font-headline-sm text-xs sm:text-sm text-text-primary font-semibold group-hover:text-primary transition-colors mb-3">${card.title}</h3>
                                </div>
                                <div class="flex flex-wrap gap-1.5">
                                    ${tagsHtml}
                                </div>
                            </button>
                        `;
                    }).join('');
                }
            }

            // 4. Architecture & Code Philosophy (Flush 3-Column Machined Strip)
            if (profile.philosophyCards && Array.isArray(profile.philosophyCards) && profile.philosophyCards.length > 0) {
                const philContainer = document.getElementById('philosophy-cards-container');
                if (philContainer) {
                    const cards = profile.philosophyCards.slice(0, 3);
                    philContainer.innerHTML = cards.map(card => `
                        <div class="p-5 sm:p-6">
                            <div class="flex items-center gap-2 mb-2">
                                <span class="material-symbols-outlined text-[18px] text-primary">${card.icon || 'speed'}</span>
                                <h3 class="font-headline-sm text-sm text-text-primary font-semibold">${card.title || ''}</h3>
                            </div>
                            <p class="font-body-sm text-xs text-text-secondary leading-relaxed">${formatRichText(card.description || '')}</p>
                        </div>
                    `).join('');
                }
            }
        }
    } catch (e) {
        console.debug('[Home] Hydration deferred:', e.message);
    }
}

// 7. Initialize All Handlers & Hydration on Load
document.addEventListener('components:ready', () => {
    initHeaderAndThemeListeners();
});

document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndThemeListeners();
    initProjectFilters();
    initContactForm();
    initSystemArchitectureDisplay();

    // Trigger page-specific hydrations (instant 0ms if cached by SWR/Prefetch)
    hydrateContactPage();
    hydratePortfolioPage();
    hydrateArticlesPage();
    hydrateResumePage();
    hydrateHomePage();
    hydrateHomeTrackRecord();

    // SWR Live Update Listener: seamlessly refresh UI if background revalidation detects changed data
    window.addEventListener('portfolio:data-updated', (event) => {
        const ep = event.detail?.endpoint;
        if (ep === '/Projects') {
            hydratePortfolioPage();
        } else if (ep === '/Articles') {
            hydrateArticlesPage();
        } else if (ep === '/Resume') {
            hydrateResumePage();
            hydrateHomeTrackRecord();
        } else if (ep === '/Profile' || ep === '/Profile/hero') {
            hydrateHomePage();
        } else if (ep === '/Contact/info') {
            hydrateContactPage();
        }
    });

    // Idle Prefetch: Warm all other page caches during idle time for 0ms transitions
    if (window.PortfolioApi && typeof window.PortfolioApi.prefetchAll === 'function') {
        window.PortfolioApi.prefetchAll();
    }

    // Modal listeners
    const modalCloseBtn = document.getElementById('case-study-close');
    const modalBackdrop = document.getElementById('case-study-modal');
    if (modalCloseBtn) modalCloseBtn.onclick = closeProjectModal;
    if (modalBackdrop) {
        modalBackdrop.onclick = (e) => {
            if (e.target === modalBackdrop) closeProjectModal();
        };
    }

    const articleModalCloseBtn = document.getElementById('article-modal-close');
    const articleModalBackdrop = document.getElementById('article-detail-modal');
    if (articleModalCloseBtn) articleModalCloseBtn.onclick = closeArticleModal;
    if (articleModalBackdrop) {
        articleModalBackdrop.onclick = (e) => {
            if (e.target === articleModalBackdrop) closeArticleModal();
        };
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeArticleModal();
            closeAvatarModal();
            closeCompetencyModal();
            const drawer = document.getElementById('mobile-menu-drawer');
            const backdrop = document.getElementById('mobile-menu-backdrop');
            if (drawer) drawer.classList.add('translate-x-full');
            if (backdrop) {
                backdrop.classList.add('opacity-0', 'pointer-events-none');
                backdrop.classList.remove('opacity-100');
            }
            document.body.style.overflow = '';
        }
    });
});
