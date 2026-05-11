/**
 * Skills Component
 */
import { Component, h } from '../core/Component.js';

function svgIcon(paths, viewBox = '0 0 24 24') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    return svg;
}

const icons = {
    code: () => svgIcon('<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>'),
    server: () => svgIcon('<rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>'),
    tools: () => svgIcon('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>'),
};

export class Skills extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        const { skills } = this.props;
        const { frontend = [], backend = [], tools = [] } = skills || {};

        const makeCategory = (label, iconFn, skillList) =>
            h('div', { className: 'skill-category' },
                h('h3', null, iconFn(), ` ${label}`),
                h('div', { className: 'skill-tags' },
                    ...skillList.map(skill =>
                        h('span', { key: skill.name }, ` ${skill.name}`)
                    )
                )
            );

        return h('section', { className: 'skills', id: 'skills' },
            h('h2', null, 'Skills'),
            h('div', { className: 'skills-grid' },
                makeCategory('Frontend', icons.code, frontend),
                makeCategory('Backend', icons.server, backend),
                makeCategory('Tools & Others', icons.tools, tools)
            )
        );
    }
}

