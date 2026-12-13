// Main script file

function openMenu() {
    const dropdown = document.getElementById('menu-dropdown');
    if (!dropdown) return;
    if (_menuCloseTimeout) {
        clearTimeout(_menuCloseTimeout);
        _menuCloseTimeout = null;
    }
    dropdown.classList.remove('menu-closing');
    dropdown.classList.add('menu-open');
}

function closeMenu() {
    const dropdown = document.getElementById('menu-dropdown');
    if (!dropdown) return;
    if (dropdown.classList.contains('menu-open')) {
        dropdown.classList.add('menu-closing');
        dropdown.classList.remove('menu-open');
        setTimeout(() => {
            dropdown.classList.remove('menu-closing');
        }, 600);
    }
}

let _menuCloseTimeout = null;

function scheduleCloseMenu() {
    _menuCloseTimeout = setTimeout(() => {
        closeMenu();
        _menuCloseTimeout = null;
    }, 120);
}

// Hover-based open/close
document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.menu-button');
    const dropdown = document.getElementById('menu-dropdown');

    if (menuButton && dropdown) {
        menuButton.addEventListener('mouseenter', openMenu);
        menuButton.addEventListener('mouseleave', scheduleCloseMenu);
        dropdown.addEventListener('mouseenter', openMenu);
        dropdown.addEventListener('mouseleave', scheduleCloseMenu);
    }
});

// Social icon typewriter effect and icon shifting
document.addEventListener('DOMContentLoaded', () => {
    const socialIcons = document.querySelectorAll('.social-icon');
    
    // Create label spans and set up typewriter effect
    socialIcons.forEach((icon) => {
        const label = icon.getAttribute('aria-label');
        if (label) {
            const labelSpan = document.createElement('span');
            labelSpan.className = 'social-icon-label';
            labelSpan.setAttribute('data-full-text', label);
            icon.appendChild(labelSpan);
            
            let typewriterTimeout = null;
            let currentText = '';
            
            icon.addEventListener('mouseenter', () => {
                // Clear any existing timeout
                if (typewriterTimeout) {
                    clearTimeout(typewriterTimeout);
                }
                
                // Reset text
                currentText = '';
                labelSpan.textContent = '';
                labelSpan.style.opacity = '1';
                
                // Shift icons to the right
                const container = icon.closest('.footer-social-icons') || icon.closest('.head-social-icons');
                if (container) {
                    const icons = Array.from(container.querySelectorAll('.social-icon'));
                    const currentIndex = icons.indexOf(icon);
                    
                    // Calculate the width needed for the label
                    // Temporarily set full text to measure
                    labelSpan.textContent = label;
                    labelSpan.style.opacity = '1';
                    const labelWidth = labelSpan.offsetWidth;
                    labelSpan.textContent = '';
                    
                    // Shift subsequent icons
                    icons.forEach((otherIcon, otherIndex) => {
                        if (otherIndex > currentIndex) {
                            otherIcon.style.transition = 'transform 0.3s ease';
                            otherIcon.style.transform = `translateX(${labelWidth + 10}px)`;
                        }
                    });
                }
                
                // Typewriter effect
                const fullText = label;
                let charIndex = 0;
                
                const typeChar = () => {
                    if (charIndex < fullText.length) {
                        currentText += fullText[charIndex];
                        labelSpan.textContent = currentText;
                        charIndex++;
                        typewriterTimeout = setTimeout(typeChar, 50); // 50ms per character
                    }
                };
                
                typeChar();
            });
            
            icon.addEventListener('mouseleave', () => {
                // Clear typewriter
                if (typewriterTimeout) {
                    clearTimeout(typewriterTimeout);
                }
                
                // Reset label
                labelSpan.textContent = '';
                labelSpan.style.opacity = '0';
                
                // Reset icon positions
                const container = icon.closest('.footer-social-icons') || icon.closest('.head-social-icons');
                if (container) {
                    const icons = container.querySelectorAll('.social-icon');
                    icons.forEach(otherIcon => {
                        otherIcon.style.transition = 'transform 0.3s ease';
                        otherIcon.style.transform = 'translateX(0)';
                    });
                }
            });
        }
    });
});

// Project side navigation — only on individual project pages
document.addEventListener('DOMContentLoaded', () => {
    const isProjectPage = document.querySelector('link[href="/css/project.css"]');
    if (!isProjectPage) return;

    const content = document.querySelector('.content');
    if (!content) return;

    const sections = Array.from(content.querySelectorAll('section')).filter(s => s.querySelector('h2') && !s.classList.contains('next-project-section'));
    if (sections.length < 2) return;

    // Give each section a stable ID if it doesn't have one
    sections.forEach(section => {
        if (!section.id) {
            const text = section.querySelector('h2').textContent.trim();
            section.id = 'sec-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        }
    });

    // Build nav element
    const nav = document.createElement('nav');
    nav.className = 'project-sidenav';
    nav.setAttribute('aria-label', 'Page sections');

    const track = document.createElement('div');
    track.className = 'project-sidenav-track';
    const progress = document.createElement('div');
    progress.className = 'project-sidenav-progress';
    track.appendChild(progress);
    nav.appendChild(track);

    sections.forEach(section => {
        const label = section.querySelector('h2').textContent.trim();
        const item = document.createElement('a');
        item.className = 'project-sidenav-item';
        item.href = '#' + section.id;

        const dot = document.createElement('span');
        dot.className = 'project-sidenav-dot';

        const labelEl = document.createElement('span');
        labelEl.className = 'project-sidenav-label';
        labelEl.textContent = label;

        item.appendChild(dot);
        item.appendChild(labelEl);
        nav.appendChild(item);

        item.addEventListener('click', e => {
            e.preventDefault();
            scrollToSection(section);
        });
    });

    // These pages are media-heavy, so a section can move while a long smooth
    // scroll is still travelling and the page lands short of the heading.
    // Re-measure once the scroll stops and close the gap, unless the reader has
    // taken over the scroll in the meantime.
    const SECTION_OFFSET = 100;
    let scrollToken = 0;

    function scrollToSection(section) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targetTop = () => Math.max(section.getBoundingClientRect().top + window.scrollY - SECTION_OFFSET, 0);
        window.scrollTo({ top: targetTop(), behavior: reduced ? 'auto' : 'smooth' });

        const token = ++scrollToken;
        const cancel = () => { scrollToken++; };
        const events = ['wheel', 'touchstart', 'keydown'];
        events.forEach(type => window.addEventListener(type, cancel, { once: true, passive: true }));

        const finish = () => {
            events.forEach(type => window.removeEventListener(type, cancel));
            if (token !== scrollToken) return;
            const drift = section.getBoundingClientRect().top - SECTION_OFFSET;
            if (Math.abs(drift) > 2) window.scrollTo({ top: targetTop(), behavior: 'auto' });
            updateActiveSection();
        };

        const timer = setTimeout(finish, 900);
        if ('onscrollend' in window) {
            window.addEventListener('scrollend', () => { clearTimeout(timer); finish(); }, { once: true });
        }
    }

    // Position absolutely to start, aligned with the h1
    nav.style.position = 'absolute';
    nav.style.top = '0';
    nav.style.left = '28px';
    nav.style.transform = 'none';
    nav.style.transition = 'opacity 0.3s ease';

    document.body.appendChild(nav);

    const navItems = Array.from(nav.querySelectorAll('.project-sidenav-item'));

    function setActive(index) {
        navItems.forEach(i => i.classList.remove('active'));
        navItems[index]?.classList.add('active');
        const pct = sections.length > 1 ? (index / (sections.length - 1)) * 100 : 0;
        progress.style.height = pct + '%';
    }

    setActive(0);

    // Pick the current section by finding the last one whose top has scrolled
    // past a line 25% down the viewport. This handles sections taller than the
    // viewport (e.g., DESIGN PROPOSAL) where IntersectionObserver thresholds fail.
    function updateActiveSection() {
        const line = window.innerHeight * 0.25;
        let idx = 0;
        for (let i = 0; i < sections.length; i++) {
            if (sections[i].getBoundingClientRect().top - line <= 0) idx = i;
            else break;
        }
        setActive(idx);
    }

    updateActiveSection();

    const footer = document.querySelector('footer');
    const footerMargin = 24;

    // Pinned to the bottom-left corner of the window the whole time; once the
    // footer scrolls into view it rides up just above it instead of covering it.
    const bottomGap = 40;

    function updateSidenavPosition() {
        const navHeight = nav.offsetHeight;
        let top = window.innerHeight - navHeight - bottomGap;

        if (footer) {
            const footerTop = footer.getBoundingClientRect().top;
            top = Math.min(top, footerTop - navHeight - footerMargin);
        }

        nav.style.position = 'fixed';
        nav.style.top = top + 'px';
        nav.style.transform = 'none';
    }

    function refresh() {
        updateActiveSection();
        updateSidenavPosition();
    }

    window.addEventListener('scroll', refresh, { passive: true });
    window.addEventListener('resize', refresh, { passive: true });

    // The covers and screenshots on these pages finish loading after
    // DOMContentLoaded and push the h1 down with them. Without this the nav
    // keeps the position it measured against a half-laid-out page and only
    // snaps into place once the reader happens to scroll.
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    if (window.ResizeObserver) new ResizeObserver(refresh).observe(document.body);

    updateSidenavPosition();
});

// Feature selection for project pages
document.addEventListener('DOMContentLoaded', () => {
    const featureNames = document.querySelectorAll('.feature-name');
    const featureContentItems = document.querySelectorAll('.feature-content-item');
    
    if (featureNames.length > 0 && featureContentItems.length > 0) {
        featureNames.forEach(featureName => {
            featureName.addEventListener('click', () => {
                const featureId = featureName.getAttribute('data-feature');
                
                // Remove active class from all feature names
                featureNames.forEach(name => name.classList.remove('active'));
                
                // Add active class to clicked feature name
                featureName.classList.add('active');
                
                // Hide all feature content items
                featureContentItems.forEach(item => item.classList.remove('active'));
                
                // Show selected feature content
                const targetContent = document.getElementById(featureId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
});


// ===== Scroll Reveal =====
(function () {
    var SELECTORS = [
        // Shared
        '.content-header',
        // Index
        '.projects-item',
        '.about-section',
        '.also-do-section',
        // About
        '.head-section',
        '.community-item',
        '.skill-category',
        // Projects listing
        '.project-item',
        // Play
        '.play-item-wrapper',
        '.play-header',
        '.play-featured',
        // Project detail pages
        '.project-header-container',
        '.key-info',
        '.overview-card',
        '.feature-item',
        '.problem-statement-container',
        '.analysis-item',
        '.analysis-block',
        '.features-container',
    ].join(', ');

    var outsideDesign = document.querySelector('#outside-design');

    var elements = Array.from(document.querySelectorAll(SELECTORS)).filter(function (el) {
        return !outsideDesign || !outsideDesign.contains(el);
    });

    // Stagger siblings that share the same parent
    var parentMap = new Map();
    elements.forEach(function (el) {
        var p = el.parentElement;
        if (!parentMap.has(p)) parentMap.set(p, []);
        parentMap.get(p).push(el);
    });
    parentMap.forEach(function (children) {
        if (children.length > 1) {
            children.forEach(function (child, i) {
                child.style.transitionDelay = Math.min(i * 0.06, 0.24) + 's';
            });
        }
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px 60px 0px' });

    elements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            // Already visible on load — reveal immediately without animation
            el.classList.add('reveal', 'in-view');
        } else {
            el.classList.add('reveal');
            observer.observe(el);
        }
    });

    // Work cards — earlier trigger so they animate in before fully entering view
    var workCards = Array.from(document.querySelectorAll('.work-card'));
    var workParentMap = new Map();
    workCards.forEach(function (el) {
        var p = el.parentElement;
        if (!workParentMap.has(p)) workParentMap.set(p, []);
        workParentMap.get(p).push(el);
    });
    workParentMap.forEach(function (children) {
        if (children.length > 1) {
            children.forEach(function (child, i) {
                child.style.transitionDelay = Math.min(i * 0.06, 0.24) + 's';
            });
        }
    });

    var workObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                workObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px 100px 0px' });

    workCards.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('reveal', 'in-view');
        } else {
            el.classList.add('reveal');
            workObserver.observe(el);
        }
    });
})();
