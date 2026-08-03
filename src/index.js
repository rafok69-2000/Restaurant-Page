import './styles.css';
import icongit from './images/icon-github.svg'

import { builHome} from './home.js';
import { buildMenu } from './menu.js';
import { buildAbout } from './about.js';

builHome();

const content = document.getElementById('content')
const btnHome = document.getElementById('home');
const btnMenu = document.getElementById('menu')
const btnAbout = document.getElementById('about')

btnHome.addEventListener('click', () => {
    content.innerHTML = '';
    builHome();
});

btnMenu.addEventListener('click', () => {
    content.innerHTML = '';
    buildMenu();
});

btnAbout.addEventListener('click', () => {
    content.innerHTML = '';
    buildAbout();
});

const linkgit = document.getElementById('link-github');
const link = document.createElement('a');
link.href = 'https://github.com/rafok69-2000/Restaurant-Page';
const span = document.createElement('span');
span.textContent = 'View on Github'
span.style.color = '#c9a96e';
const img = document.createElement('img');
img.src = icongit;
img.style.height = '25px';
img.style.width = '25px';

link.appendChild(span);
link.appendChild(img);
linkgit.appendChild(link);