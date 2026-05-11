/**
 * Navigation Component
 */
import { Component, h } from '../core/Component.js';
import { $, $$, scrollToElement, debounce } from '../utils/dom.js';

export class Navigation extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return h('header', { className: 'heading' },
            h('nav', { className: 'navbar' },
                h('img', { className: 'logo', src: './assets/logo.svg', alt: 'logo', width: '40', height: '40' }),
                h('div', { className: 'menu_icon', onclick: 'toggleMenu()' },
                    h('div', { className: 'burger' },
                        h('div', { className: 'line line1' }),
                        h('div', { className: 'line line2' }),
                        h('div', { className: 'line line3' })
                    )
                ),
                h('ul', { className: 'nav-links' },
                    h('li', null, h('a', { href: '#about' }, 'About')),
                    h('li', null, h('a', { href: '#experience' }, 'Experience')),
                    h('li', null, h('a', { href: '#projects' }, 'Projects')),
                    h('li', null, h('a', { href: '#skills' }, 'Skills'))
                )
            ),
            h('div', { id: 'menu' },
                h('ul', null,
                    h('li', null, 'About'),
                    h('li', null, 'Work')
                )
            )
        );
    }

    async mount(container, prepend = false) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        if (container) {
            const element = this.render();
            const html = element.outerHTML;
            
            if (prepend) {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = html;
                container.insertBefore(tempDiv.firstChild, container.firstChild);
            } else {
                container.insertAdjacentHTML('afterbegin', html);
            }
            this.element = container;
            this.onMount();
        }
    }

    onMount() {
        this.initNavigation();
        this.initMobileMenu();
        this.initScrollEffects();
    }

    initNavigation() {
        const navbar = $('.navbar');
        const navLinks = $$('.navbar ul li a');

        // Cache layout values once; refresh only on resize to avoid forced reflows on scroll
        let navbarHeight = navbar.offsetHeight;
        let sectionCache = [];

        function cacheSectionPositions() {
            navbarHeight = navbar.offsetHeight;
            sectionCache = $$('section[id]').map(s => ({
                id: s.getAttribute('id'),
                top: s.offsetTop,
                height: s.offsetHeight,
            }));
        }

        cacheSectionPositions();
        window.addEventListener('resize', cacheSectionPositions, { passive: true });

        // Smooth scroll for navigation links
        $$('.nav-links a').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');

                $$('.nav-links a').forEach(link => link.classList.remove('active'));
                anchor.classList.add('active');

                scrollToElement(targetId, navbarHeight);

                const navLinksEl = $('.nav-links');
                if (navLinksEl.classList.contains('active')) {
                    this.toggleMenu();
                }
            });
        });

        // Highlight active nav link on scroll — reads only from cache, no layout queries
        const highlightNavLink = debounce(() => {
            const scrollY = window.pageYOffset;

            if (scrollY < 100) {
                navLinks.forEach(link => link.classList.remove('active'));
                return;
            }

            let currentSection = null;
            for (const { id, top, height } of sectionCache) {
                const sectionTop = top - navbarHeight - 100;
                if (scrollY >= sectionTop && scrollY < sectionTop + height) {
                    currentSection = id;
                }
            }

            navLinks.forEach(link => {
                link.classList.toggle('active', currentSection !== null && link.getAttribute('href') === `#${currentSection}`);
            });
        }, 100);

        window.addEventListener('scroll', highlightNavLink, { passive: true });
    }

    initMobileMenu() {
        // Make toggleMenu available globally
        window.toggleMenu = () => {
            this.toggleMenu();
        };

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const menuIcon = $('.menu_icon');
            const navLinks = $('.nav-links');

            if (!menuIcon.contains(e.target) && !navLinks.contains(e.target)) {
                menuIcon.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });

        // Close menu when clicking a link
        $$('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if ($('.nav-links').classList.contains('active')) {
                    this.toggleMenu();
                }
            });
        });
    }

    toggleMenu() {
        const menuIcon = $('.menu_icon');
        const navLinks = $('.nav-links');

        menuIcon.classList.toggle('active');
        navLinks.classList.toggle('active');
    }

    initScrollEffects() {
        const navbar = $('.navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }
}

