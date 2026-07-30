import './menu.css'
import pizzaImg from './images/pizza.jpg'
import lasgnaImg from './images/lasagna.jpg'
import risottoImg from './images/risotto.jpg'
import minestrone_soupImg from './images/minestrone-soup.jpeg'
import carbonaraImg from './images/carbonara.jpeg'
import osso_bucoImg from './images/osso-buco.jpeg'

const menu = [
    {
        name: 'Pizza',
        img: pizzaImg,
        description: 'Pizza does not need a presentation, everyone knows its immense variety of ingredients and flavors, which admits meats, vegetables, fruits, fish, seafood, sausage and a long etcetera. '
    },
    {
        name: 'Lasagna',
        img: lasgnaImg,
        description: 'This paste cut into sheets is another of the star dishes of Italian cuisine. Each Italian region prepares different versions of lasagna.'
    },
    {
        name:'Risotto',
        img: risottoImg,
        description: 'The ingredients of classic risotto are Parmesan rice and cheese. It is a meal native to the northern Italian (Piedmont, Lombardy and Verona).'
    },
    {
        name: 'Minestrone Soup',
        img: minestrone_soupImg,
        description: 'This popular vegetable soup contains pasta (usually a type of short pasta) and, in certain recipes, ham, chicken or pieces of meat.'
    },
    {
        name: 'Carbonara',
        img: carbonaraImg,
        description: 'Carbonara sauce comes from the region of Lazio. It is made with egg, bacon or guantial, cheese and black pepper. '
    },
    {
        name: 'Osso Buco',
        img: osso_bucoImg,
        description: 'This dish, native to Milan, consists of a non-boned beef jarret stew, with a garnish of carrots, onions, white wine and tomato sauce.'
    }

];

function buildMenu () {

const content = document.getElementById('content');
const grid = document.createElement('div');
grid.classList.add('grid');

menu.forEach(food => {
    const card = document.createElement('div');
    card.classList.add('card');
    const img = document.createElement('img');
    img.classList.add('menu-img');
    img.src = food.img;
    const info = document.createElement('div');
    info.classList.add('info')
    const p = document.createElement('p');
    p.textContent = food.description;
    const title = document.createElement('h2');
    title.textContent = food.name;

    info.appendChild(title)
    info.appendChild(p)
    card.appendChild(img);
    card.appendChild(info);
    grid.appendChild(card);
})

content.appendChild(grid);

}

export {buildMenu};