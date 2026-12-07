const eventButton = document.querySelector('#event-button');
const eventText = document.querySelector('#event-text');
const eventImage = document.querySelector('#event-image');

eventButton?.addEventListener('click', () => {
	if (eventText) eventText.textContent = 'evento realizado';
	if (eventImage) {
		eventImage.src = 'media/pulque.jpg';
		eventImage.alt = 'Pulque para celebrar';
	}
	console.log('Se hizo clic en el botón Evento.');
});