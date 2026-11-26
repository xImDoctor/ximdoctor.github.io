const profile = 'https://github.com/xImDoctor';

const sections = [
    {
        id: 'about',
        icon: 'icons/about-cover.png',
        title: 'About me',
        summary: 'I work across machine learning, systems programming and game development.',
        entries: [
            ['About Andrew', 'A closer look at my background and interests.', 'https://ximdoctor.github.io/page-with-bootstrap/index.html'],
            ['GitHub profile', 'Explore my public repositories and contributions.', profile]
        ]
    },
    {
        id: 'research',
        title: 'ML & Research',
        summary: 'Handwriting recognition, LLM agent research and technical AI safety.',
        icon: 'icons/ml-research.svg',
        entries: [
            ['Handwritten Math Recognition', 'Convert handwritten math to LaTeX.', profile + '/hme-recognition-app'],
            ['Russian Handwriting Recognition', 'Recognize handwritten text with a CRNN.', profile + '/hand-crnn-app'],
            ['propagate-bench', 'Study free-riding in knowledge transfer between LLM agents.', profile + '/propagate-bench'],
            ['Technical AI Safety Mind Map', 'A visual map from the Technical AI Safety course.', profile + '/tech-ai-safety-mindmap'],
            ['Sirius Summer · Mentoring', 'A project on student engagement in educational videos.', profile + '/determining-the-degree-of-involvement']
        ]
    },
    {
        id: 'games',
        title: 'Games & Systems',
        summary: 'A raycasting engine, an Android game and a networked maze written in C.',
        icon: 'icons/games-systems.svg',
        entries: [
            ['AndEngine', 'A 2.5D raycasting engine in C++ with an OpenGL renderer.', profile + '/AndEngine'],
            ['Flotilla', 'A naval battle game for Android, written in Kotlin.', profile + '/Flotilla'],
            ['Xlib Maze Game', 'A networked maze with a Unix/Linux Xlib client.', profile + '/xlib-maze-game']
        ]
    },
    {
        id: 'academic',
        title: 'Academic Work',
        summary: 'University coursework in frontend development, PHP and databases.',
        icon: 'icons/academic-work.svg',
        entries: [
            ['HTML, CSS & JavaScript', 'Browser demos from the university web course.', 'https://ximdoctor.github.io/html-css-js-labs/index.html'],
            ['PHP Labs', 'Source code from the PHP course.', profile + '/php-labs'],
            ['Web Labs', 'PHP, object-oriented programming and web hosting.', profile + '/web-labs'],
            ['PHP & MySQL App', 'A small web interface for running SQL queries.', profile + '/mySQL-php-app']
        ]
    },
    {
        id: 'contacts',
        title: 'Contacts',
        summary: 'Find me on GitHub or reach out by email.',
        icon: 'icons/contacts.svg',
        entries: [
            ['Email', 'andrew@imdoc.ru', 'mailto:andrew@imdoc.ru'],
            ['GitHub', '@xImDoctor', profile]
        ]
    }
];

// DOM Elements
const tabList = document.getElementById('tabs');
const panel = document.getElementById('preview');
const art = document.getElementById('section-art');
const title = document.getElementById('section-title');
const summary = document.getElementById('section-summary');
const entries = document.getElementById('section-entries');

// State variables
let selected = -1;

/**
 * Create the artwork for a tab or its preview
 */
function makeIcon(section) {
    const icon = document.createElement('img');
    icon.src = section.icon;
    icon.alt = '';
    if (section.icon.endsWith('.svg')) icon.className = 'pixel-icon';
    return icon;
}

function makeEntry([name, description, href]) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'entry';
    link.href = href;

    const label = document.createElement('strong');
    label.textContent = name;
    const detail = document.createElement('small');
    detail.textContent = description;
    const arrow = document.createElement('span');
    arrow.textContent = '↗';
    arrow.setAttribute('aria-hidden', 'true');

    link.append(label, detail, arrow);
    item.append(link);
    return item;
}

const tabs = sections.map((section, index) => {
    const tab = document.createElement('button');
    tab.className = 'tab';
    tab.id = 'tab-' + section.id;
    tab.type = 'button';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;

    const label = document.createElement('span');
    label.textContent = section.title;
    tab.append(makeIcon(section), label);
    tab.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !panel.contains(document.activeElement)) showSection(index);
    });
    tab.addEventListener('click', () => showSection(index));
    tabList.append(tab);
    return tab;
});

/**
 * Select a tab and update the preview
 */
function showSection(index) {
    if (index === selected) return;

    if (selected >= 0) {
        tabs[selected].setAttribute('aria-selected', 'false');
        tabs[selected].tabIndex = -1;
    }

    selected = index;
    tabs[index].setAttribute('aria-selected', 'true');
    tabs[index].tabIndex = 0;

    const section = sections[index];
    panel.setAttribute('aria-labelledby', tabs[index].id);
    title.textContent = section.title;
    summary.textContent = section.summary;
    art.replaceChildren(makeIcon(section));
    entries.replaceChildren(...section.entries.map(makeEntry));
}

function moveSection(offset) {
    showSection((selected + offset + sections.length) % sections.length);
}

document.getElementById('prev').addEventListener('click', () => moveSection(-1));
document.getElementById('next').addEventListener('click', () => moveSection(1));

// Keyboard navigation
document.addEventListener('keydown', event => {
    const inTabs = tabList.contains(event.target);
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        if (panel.contains(event.target) && event.target !== panel) return;
        moveSection(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (inTabs && (event.key === 'Home' || event.key === 'End')) {
        showSection(event.key === 'Home' ? 0 : sections.length - 1);
    } else {
        return;
    }

    event.preventDefault();
    if (inTabs) tabs[selected].focus();
});

showSection(0);
