/**
 * Hero Component
 */
import { Component, h } from '../core/Component.js';

export class Hero extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        const { name, pronouns, role, age, location, tagline, social } = this.props;
        return h('section', { className: 'main' },
            h('div', { className: 'text' },
                h('div', { className: 'name' },
                    h('h1', null,
                        h('span', { className: 'highlight' }, name)
                    ),
                    h('h2', { className: 'pronouns' },
                        h('span', null, pronouns)
                    ),
                ),
                h('div', { className: 'tech-stack' },
                    h('img', { src: './assets/nodejs.svg', alt: 'nodejs', width: '30', height: '30', loading: 'lazy' }),
                    h('img', { src: './assets/react.svg', alt: 'react', width: '30', height: '30', loading: 'lazy' }),
                    h('img', { src: './assets/mongodb.svg', alt: 'mongodb', width: '30', height: '30', loading: 'lazy' })
                ),
                h('div', { className: 'tagline' },
                    h('h2', { className: 'role' },
                        h('span', { className: 'web_image' },
                            h('img', { src: './assets/Web.svg', alt: 'web', width: '50', height: '50', loading: 'eager' })
                        ),
                        h('span', { className: 'text-gradient' }, role)
                    ),
                    h('p', { className: 'info' },
                        `${age} years old • ${location}`
                    ),
                    h('p', { className: 'passion' }, tagline)
                ),
                h('div', { className: 'connect' },
                    h('a', { href: social.linkedin, target: '_blank', 'aria-label': 'LinkedIn' },
                        h('img', { src: './assets/linkedin.svg', alt: 'linkedin', width: '24', height: '24', loading: 'lazy' })
                    ),
                    h('a', { href: social.github, target: '_blank', 'aria-label': 'GitHub' },
                        h('img', { src: './assets/github.svg', alt: 'github', width: '24', height: '24', loading: 'lazy' })
                    ),
                    h('a', { href: social.twitter, target: '_blank', 'aria-label': 'Twitter' },
                        h('img', { src: './assets/twitter.svg', alt: 'twitter', width: '24', height: '24', loading: 'lazy' })
                    )
                )
            ),
            h('div', { className: 'poster_boy' },
                h('img', { src: './assets/poster_boy.svg', alt: 'hero', width: '180', height: '180', fetchpriority: 'high', loading: 'eager' })
            )
        );
    }
}

