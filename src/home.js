import './home.css'

function builHome() {
    const content = document.getElementById('content');
    const img = document.createElement('div');
    img.classList.add('img');
    const hero = document.createElement('div');
    hero.classList.add('hero');
    const span = document.createElement('span');
    span.style.whiteSpace = 'pre-line'
    span.textContent = 'THE BEST RESTAURANT \n IN THE WORLD'
    const br = document.createElement('br')
    const button = document.createElement('button');
    button.textContent = 'Reserve a table';

    content.appendChild(img);
    content.appendChild(hero);
    hero.appendChild(span);
    span.appendChild(br)
    hero.appendChild(button)
}

export {builHome};