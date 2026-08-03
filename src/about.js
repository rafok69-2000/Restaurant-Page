import './about.css'

function buildAbout () {
    const content = document.getElementById('content');
    content.classList.add('content');
    const main = document.createElement('div');
    main.classList.add('main');

    const contact = document.createElement('div');
    const contacTitle = document.createElement('span');
    const descriptionCont = document.createElement('p');
    contacTitle.textContent = 'Contact'
    contact.classList.add('card-about');
    descriptionCont.textContent = '+52 123-456-1243';

    const addres = document.createElement('div');
    const addresTitle = document.createElement('span');
    const descriptionAdd = document.createElement('p');
    addresTitle.textContent = 'Addres';
    addres.classList.add('card-about');
    descriptionAdd.textContent = '#333 Italian Street'

    const hours = document.createElement('div');
    const hoursTitle = document.createElement('span');
    const descriptionHours = document.createElement('p');
    hoursTitle.textContent = 'Hours'
    hours.classList.add('card-about');
    descriptionHours.textContent = '7:00 a.m - 10:00 p.m, Monday - Sunday'
    
    contact.appendChild(contacTitle);
    contact.appendChild(descriptionCont);
    addres.appendChild(addresTitle);
    addres.appendChild(descriptionAdd);
    hours.appendChild(hoursTitle);
    hours.appendChild(descriptionHours);
    main.appendChild(contact);
    main.appendChild(addres);
    main.appendChild(hours);
    content.appendChild(main);
}

export {buildAbout};