import './styles.css';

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