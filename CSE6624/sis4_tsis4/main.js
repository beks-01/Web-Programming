function filterProjects(category) {
	let items = document.querySelectorAll('.items');
	for (let i = 0; i < items.length; i++) {
		let item = items[i];
		if (category === 'all' || item.getAttribute('data-category') === category) {
			item.style.display = 'block';
		} else {
			item.style.display = 'none';
		}
	}
}
let msgInput = document.getElementById('msg');
try {
	if (localStorage.getItem('draftMsg')) {
		msgInput.value = localStorage.getItem('draftMsg');
	}
	msgInput.addEventListener('input', function() {
		localStorage.setItem('draftMsg', msgInput.value);
	});
} catch (e) {
	console.log('Storage disabled');
}
document.getElementById('contactForm').addEventListener('submit', function(e) {
	e.preventDefault();
	alert('Message sent!');
	msgInput.value = '';
	try {
		localStorage.removeItem('draftMsg');
	} catch (e) {}
});