const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

const setMenuOpen = (isOpen) => {
	menuToggle?.setAttribute('aria-expanded', String(isOpen));
	menuToggle?.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
	mainNav?.classList.toggle('is-open', isOpen);
};

menuToggle?.addEventListener('click', () => {
	const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
	setMenuOpen(!isExpanded);
});

mainNav?.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') setMenuOpen(false);
});

window.addEventListener('resize', () => {
	if (window.innerWidth > 900) setMenuOpen(false);
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const banner = document.getElementById('banner');
if (banner) banner.classList.add('bg-warning');

if (document.getElementById('testimonios')) {
	const testimoniosVip = document.getElementsByClassName('testimonio-vip');
	for (const testimonio of testimoniosVip) {
		testimonio.classList.add('text-primary');
	}

	const parrafos = document.getElementsByTagName('p');
	for (const parrafo of parrafos) {
		parrafo.classList.add('text-danger');
	}
}

const formularioContacto = document.getElementById('formulario-contacto');
if (formularioContacto) {
	const primerCampoTexto = document.querySelector('input[type="text"]');
	primerCampoTexto?.classList.add('bg-success');

	document.querySelectorAll('button').forEach((boton) => {
		boton.classList.add('btn-danger');
	});

	const camposNombre = document.getElementsByName('nombre');
	for (const campoNombre of camposNombre) {
		campoNombre.classList.add('text-warning');
	}

	const formularioOpinion = document.getElementById('formulario-opinion');
	const formularioOpinionStatus = document.getElementById('formulario-opinion-status');
	formularioOpinion?.addEventListener('submit', (event) => {
		event.preventDefault();
		if (formularioOpinionStatus) {
			formularioOpinionStatus.textContent = 'Gracias por escribirnos. Esta demostración no envía ni guarda tus datos.';
		}
	});
}

let botonColor = document.getElementById("cambiarColor");
let cajas = document.getElementsByClassName("caja");

if (botonColor) {
	botonColor.addEventListener("click", function() {
		for (let i = 0; i < cajas.length; i++) {
			cajas[i].style.backgroundColor = "lightcoral";
		}
	});
}

let primeraCaja = document.querySelector(".caja");
if (primeraCaja) {
	primeraCaja.style.backgroundColor = "lightgreen";
}

let botonTexto = document.getElementById("cambiarTexto");
let titulo = document.getElementById("titulo");
if (botonTexto && titulo) {
	botonTexto.addEventListener("click", function() {
		titulo.textContent = "¡Texto cambiado!";
	});
}

const uxSurvey = document.querySelector('.ux-survey');
const uxSurveyStatus = document.querySelector('#ux-survey-status');
uxSurvey?.addEventListener('submit', (event) => {
	event.preventDefault();
	if (uxSurveyStatus) {
		uxSurveyStatus.textContent = 'Gracias por participar. Esta demostración no envía ni guarda tus respuestas.';
	}
});

const menuSearch = document.querySelector('#menu-search-input');
const menuSearchStatus = document.querySelector('#menu-search-status');
const menuItems = [...document.querySelectorAll('.menu-item')];
const menuTabs = [...document.querySelectorAll('.menu-tab-content .tab-pane')];

const normalizeText = (text) => text
	.toLocaleLowerCase('es')
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '');

menuSearch?.addEventListener('input', () => {
	const query = normalizeText(menuSearch.value.trim());
	const terms = query.split(/\s+/).filter(Boolean);
	let visibleItems = 0;

	menuItems.forEach((item) => {
		const searchableText = normalizeText(item.textContent);
		const matches = terms.every((term) => searchableText.includes(term));
		item.hidden = !matches;
		if (matches) visibleItems += 1;
	});

	const BootstrapTab = window.bootstrap?.Tab;
	const matchingTab = query
		? menuTabs.find((tab) => [...tab.querySelectorAll('.menu-item')].some((item) => !item.hidden))
		: menuTabs[0];
	if (BootstrapTab && matchingTab) {
		const tabButton = document.querySelector(`[data-bs-target="#${matchingTab.id}"]`);
		if (tabButton) BootstrapTab.getOrCreateInstance(tabButton).show();
	}

	if (menuSearchStatus) {
		menuSearchStatus.textContent = query
			? `${visibleItems} ${visibleItems === 1 ? 'resultado' : 'resultados'}`
			: `${menuItems.length} opciones en el menú`;
	}
});
