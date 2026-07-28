import './styles.css';

import { builHome } from './home.js';

builHome();

const content = document.getElementById('content')
const btnHome = document.getElementById('home');
const btnMenu = document.createElement('menu')
const btnAbout = document.createElement('about')

btnHome.addEventListener('click', () => {
    content.innerHTML = '';
    builHome();
})