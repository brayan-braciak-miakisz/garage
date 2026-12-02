const cars = [
  ['bmw-m4', 'BMW', 'M4 Coupé', 2018, 68200, 'Essence', 42750, 1],
  ['audi-rs6', 'Audi', 'RS 6 Avant', 2021, 49400, 'Essence', 76840, 2],
  ['mercedes-amg', 'Mercedes-Benz', 'AMG GT 63', 2020, 56800, 'Essence', 74495, 3],
  ['porsche-911', 'Porsche', '911 Carrera', 2020, 47300, 'Essence', 89200, 0],
  ['fiat-500', 'Fiat', '500 1.2', 2017, 79300, 'Essence', 7375, 5],
  ['mercedes-cls', 'Mercedes-Benz', 'CLS 350 d', 2018, 96500, 'Diesel', 27865, 6]
].map(([id, make, model, year, km, fuel, price, photo]) => ({id, make, model, year, km, fuel, price, photo}));

const services = [
  ['Petit et grand entretien', 'Vidange, filtres et vérification des points de sécurité selon les besoins du véhicule.'],
  ['Mécanique', 'Recherche de panne et interventions sur les éléments mécaniques du véhicule.'],
  ['Diagnostic', 'Lecture des défauts et recherche de l’origine d’un voyant ou d’un dysfonctionnement.'],
  ['Carrosserie', 'Évaluation des dommages et des possibilités de remise en état.'],
  ['Pare-brise', 'Vérification des impacts et orientation vers une réparation ou un remplacement.'],
  ['Lavage', 'Nettoyage intérieur et extérieur du véhicule.'],
  ['Contrôle technique', 'Préparation du véhicule et demande d’accompagnement pour son passage au contrôle.']
];

const format = new Intl.NumberFormat('fr-BE');
const money = new Intl.NumberFormat('fr-BE', {style:'currency', currency:'EUR', maximumFractionDigits:0});
const main = document.querySelector('main');
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const makes = [...new Set(cars.map(car => car.make))].sort();
const allMakes = 'Toutes les marques';
const stockFilters = {search:'', make:'', fuel:'', sort:''};
const name = car => car.make + ' ' + car.model;
const picture = car => 'assets/car-' + car.photo + '.jpg';
const specs = car => '<div class="specs"><span>' + car.year + '</span><span>' + format.format(car.km) + ' km</span><span>' + car.fuel + '</span></div>';

function card(car) {
  return `<article class="card car-card"><a class="car-link" href="#vehicules/${car.id}">
  <div class="car-image"><img src="${picture(car)}" alt="" loading="lazy"><span class="badge">Exemple fictif</span></div>
  <div class="card-body"><h3>${name(car)}</h3>${specs(car)}<p class="car-price">${money.format(car.price)}</p></div></a></article>`;
}

function intro(kicker, title, copy) {
  return `<section class="page-intro"><div class="wrap"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lead">${copy}</p></div></section>`;
}

function home() {
  return `<section class="hero"><div class="wrap hero-inner">
    <p class="kicker">Garage multimarque · Belgique</p>
    <h1>Votre garage<br>automobile à<span>Wauthier-Braine.</span></h1>
    <p>Véhicules d’occasion, entretien et mécanique. Retrouvez nos véhicules et les services de l’atelier.</p>
    <div class="actions"><a class="button" href="#vehicules">Découvrir nos véhicules</a></div>
    </div><span class="hero-caption">Visuel d’illustration</span></section>
  <section class="section"><div class="wrap"><div class="section-head"><div><p class="kicker">Véhicules d’occasion</p><h2>Véhicules en vedette</h2><p>Une sélection fictive pour découvrir le catalogue.</p></div><a class="button light" href="#vehicules">Voir le catalogue</a></div>
  <div class="grid featured">${cars.slice(0,3).map(card).join('')}</div></div></section>
  <section class="section dark"><div class="wrap split"><img src="assets/car-4.jpg" alt="Véhicule en atelier, photo illustrative" loading="lazy"><div><p class="kicker">Atelier &amp; Services</p><h2>L’entretien de votre véhicule</h2><p class="lead">Entretien courant, mécanique, diagnostic et préparation au contrôle technique.</p><div class="actions"><a class="button" href="#atelier">Découvrir l’atelier</a></div></div></div></section>
  <section class="section"><div class="wrap split"><div><p class="kicker">Contact</p><h2>Venez nous voir</h2><p class="lead">Parc Industriel 4, 1440 Wauthier-Braine</p></div><div class="actions"><a class="button" href="#contact">Coordonnées et horaires</a></div></div></section>`;
}

function dropdown(id, label, options, selected) {
  const active = options.find(([value]) => value === selected);
  return `<div class="choice-field"><span id="${id}-label">${label}</span>
  <input type="hidden" name="${id}" value="${selected}">
  <details class="choice-menu"><summary aria-labelledby="${id}-label ${id}-value"><span id="${id}-value">${active[1]}</span></summary>
  <div class="choice-options" role="group" aria-labelledby="${id}-label">
  ${options.map(([value, text]) => `<button type="button" value="${value}" aria-pressed="${value === selected}"><span>${text}</span></button>`).join('')}
  </div></details></div>`;
}

function catalogue() {
  return intro('Occasions', 'Nos véhicules', 'Catalogue de démonstration. Les véhicules, prix et kilométrages sont fictifs. Les photos sont illustratives.') + `<section class="section"><div class="wrap">
  <div class="filters" aria-label="Filtres du catalogue">
  <label>Rechercher<input type="search" name="search" autocomplete="off" placeholder="Marque ou modèle"></label>
  ${dropdown('make', 'Marque', [['', allMakes], ...makes.map(make => [make, make])], stockFilters.make)}
  ${dropdown('fuel', 'Carburant', [['', 'Tous les carburants'], ['Essence', 'Essence'], ['Diesel', 'Diesel']], stockFilters.fuel)}
  ${dropdown('sort', 'Trier', [['', 'Sélection'], ['asc', 'Prix croissant'], ['desc', 'Prix décroissant']], stockFilters.sort)}</div>
  <p class="results" role="status"></p><div class="grid" id="stock"></div></div></section>`;
}

function updateStock() {
  const match = stockFilters.search.trim().toLocaleLowerCase('fr');
  const filtered = cars.filter(car =>
    name(car).toLocaleLowerCase('fr').includes(match) &&
    (!stockFilters.make || car.make === stockFilters.make) &&
    (!stockFilters.fuel || car.fuel === stockFilters.fuel));
  if (stockFilters.sort) filtered.sort((a,b) => stockFilters.sort === 'asc' ? a.price - b.price : b.price - a.price);
  main.querySelector('.results').textContent = filtered.length + (filtered.length === 1 ? ' véhicule' : ' véhicules');
  main.querySelector('#stock').innerHTML = filtered.length ? filtered.map(card).join('') : '<p>Aucun véhicule ne correspond à ces filtres.</p>';
}

function bindDropdown(filter) {
  const field = filter.previousElementSibling;
  const summary = filter.querySelector('summary');
  const value = summary.querySelector('span');
  const options = [...filter.querySelectorAll('button')];

  options.forEach(option => option.addEventListener('click', () => {
    field.value = option.value;
    value.textContent = option.textContent;
    options.forEach(item => item.setAttribute('aria-pressed', String(item === option)));
    field.dispatchEvent(new Event('input'));
    filter.open = false;
    summary.focus();
  }));

  filter.addEventListener('keydown', event => {
    if (event.key === 'Escape' && filter.open) {
      filter.open = false;
      summary.focus();
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    if (!filter.open && !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    filter.open = true;
    const current = options.indexOf(document.activeElement);
    const direction = event.key === 'ArrowUp' ? -1 : 1;
    const selected = options.findIndex(option => option.value === field.value);
    let next = current === -1 ? selected : (current + direction + options.length) % options.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = options.length - 1;
    options[next].focus();
  });
  filter.addEventListener('focusout', event => {
    if (event.relatedTarget && !filter.contains(event.relatedTarget)) filter.open = false;
  });
}

function detail(car) {
  return intro('Fiche de démonstration', name(car), 'Annonce fictive · Photos illustratives') + `<section class="section"><div class="wrap">
  <a class="back" href="#vehicules">Retour au catalogue</a><div class="split">
  <div class="gallery"><img id="gallery-photo" src="${picture(car)}" alt="Vue d’ensemble, illustration de ${car.make}">
  <div class="thumbs" aria-label="Galerie"><button type="button" data-view="full" aria-pressed="true" aria-label="Vue d’ensemble"><img src="${picture(car)}" alt=""></button>
  <button type="button" data-view="detail" aria-pressed="false" aria-label="Vue rapprochée"><img src="assets/detail-${car.photo}.jpg" alt=""></button></div></div>
  <div class="gallery-info"><h2>${money.format(car.price)}</h2>${specs(car)}<p class="lead">Cette fiche illustre les informations qui pourront accompagner chaque véhicule du catalogue.</p><a class="button" href="#contact/vehicule/${car.id}">Contacter le garage</a></div>
  </div></div></section>`;
}

function workshop() {
  return intro('Garage multimarque', 'Atelier &amp; Services', 'Les prestations ci-dessous sont à confirmer avec Cars Village.') + `<section class="section"><div class="wrap">
  <div class="grid">${services.map(([title,copy]) => `<article class="card service"><div class="service-index" aria-hidden="true"></div><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
  </div></section>`;
}

function about() {
  return intro('Wauthier-Braine', 'À propos de Cars Village', 'Un garage multimarque et un espace dédié aux véhicules d’occasion.') + `<section class="section"><div class="wrap split">
  <div><p class="kicker">Le showroom</p><h2>Découvrez le garage</h2><p class="lead">Cars Village réunit un showroom de véhicules d’occasion et un atelier à Wauthier-Braine.</p><p class="hint">Présentation et photos du garage à valider.</p></div>
  <div><img src="assets/showroom.webp" alt="Showroom automobile, visuel d’illustration"><p class="hint">Visuel provisoire du showroom</p></div></div></section>
  <section class="section dark"><div class="wrap split"><div class="placeholder">Emplacement réservé à la photo de l’équipe</div>
  <div><p class="kicker">L’équipe</p><h2>Les compétences de l’atelier</h2><p class="lead">Entretien, mécanique et diagnostic sont les domaines présentés dans cette maquette. La présentation de l’équipe sera complétée avec Cars Village.</p></div></div></section>`;
}

function contact(mode, car) {
  return intro('Venir au garage', 'Contact', 'Coordonnées, horaires et demande de rendez-vous.') + `<section class="section"><div class="wrap contact-grid">
  <div class="card panel"><h2>Cars Village SRL</h2><address><p>Parc Industriel 4<br>1440 Wauthier-Braine, Belgique</p>
  <p>+32 2 000 00 00 <small>(fictif)</small><br><a class="contact-link" href="mailto:lemail@carsvillage.com">lemail@carsvillage.com</a></p></address><p>BCE / TVA 123456789123</p>
  <p><strong>Horaires à confirmer</strong><br>Lundi au vendredi · 9 h–18 h<br>Samedi · 10 h–14 h</p></div>
  <div class="card panel"><h2 id="form-title" tabindex="-1">${mode === 'rendez-vous' ? 'Demander un rendez-vous' : 'Écrire au garage'}</h2><p class="hint">Formulaire de démonstration. Aucune donnée ne sera transmise.</p>
  <form class="form-grid" aria-labelledby="form-title"><label>Nom<input required name="nom" autocomplete="name"></label>
  <label>E-mail<input required type="email" name="email" autocomplete="email"></label>
  <label>Téléphone<input type="tel" name="telephone" autocomplete="tel"></label>
  ${dropdown('sujet', 'Sujet', [['', 'Sélectionner un sujet'], ['atelier', 'Rendez-vous atelier'], ['vehicule', 'Véhicule d’occasion'], ['autre', 'Autre demande']], mode === 'rendez-vous' ? 'atelier' : car ? 'vehicule' : '')}
  <label class="full">Message<textarea required name="message" rows="5">${car ? 'Bonjour, je souhaite en savoir plus sur la fiche ' + name(car) + '.' : ''}</textarea></label>
  <button class="button full" type="submit">Simuler l’envoi</button></form>
  <p class="notice" role="status" hidden></p></div></div></section>`;
}

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

function render(focus = false) {
  const [route, secondary, id] = location.hash.slice(1).split('/');
  if (route === 'content' && focus) {
    main.focus();
    return;
  }
  const car = cars.find(item => item.id === secondary);
  const pages = {
    accueil: ['Accueil', home],
    vehicules: [car ? name(car) : 'Nos véhicules', () => car ? detail(car) : catalogue()],
    atelier: ['Atelier & Services', workshop],
    'a-propos': ['À propos', about],
    contact: ['Contact', () => contact(secondary, cars.find(item => item.id === id))]
  };
  const page = Object.hasOwn(pages, route) ? route : 'accueil';
  document.title = pages[page][0] + ' | Cars Village';
  main.innerHTML = pages[page][1]();
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  toggleMenu(false);
  main.querySelectorAll('.choice-menu').forEach(bindDropdown);
  if (page === 'vehicules' && !car) {
    main.querySelectorAll('.filters input').forEach(field => {
      field.value = stockFilters[field.name];
      field.addEventListener('input', () => {
        stockFilters[field.name] = field.value;
        updateStock();
      });
    });
    updateStock();
  }
  if (car && page === 'vehicules') {
    const photo = main.querySelector('#gallery-photo');
    const buttons = [...main.querySelectorAll('.thumbs button')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const close = button.dataset.view === 'detail';
      photo.src = close ? 'assets/detail-' + car.photo + '.jpg' : picture(car);
      photo.alt = (close ? 'Vue rapprochée' : 'Vue d’ensemble') + ', illustration de ' + car.make;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    }));
  }
  const form = main.querySelector('form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const status = main.querySelector('.notice');
    status.hidden = false;
    if (!form.elements.sujet.value) {
      status.textContent = 'Sélectionnez un sujet pour continuer.';
      form.querySelector('summary').focus();
      return;
    }
    status.textContent = 'Simulation terminée. Aucun message n’a été envoyé et aucun rendez-vous n’a été réservé.';
  });
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
  }
}

menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('click', event => {
  main.querySelectorAll('.choice-menu[open]').forEach(filter => {
    if (!filter.contains(event.target)) filter.open = false;
  });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render(true));
render();
