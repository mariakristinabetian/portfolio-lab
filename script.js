document.addEventListener('DOMContentLoaded', () => {
	setCurrentYear();
	setupHireMeAlert();
	setupMobileNavToggle();
	setupSlider();
	setupBackToTop();
	setupFormValidation();
});

function setCurrentYear() {
	const yearEl = document.getElementById('year');
	if (yearEl) {
		yearEl.textContent = new Date().getFullYear();
	}
}

function setupHireMeAlert() {
	const hireBtn = document.getElementById('hireMeBtn');
	if (!hireBtn) return;
	hireBtn.addEventListener('click', (e) => {
		alert('Thanks for reaching out! Please fill in the contact form below.');
	});
}

function setupMobileNavToggle() {
	const toggle = document.querySelector('.nav-toggle');
	const navbar = document.querySelector('.navbar');
	if (!toggle || !navbar) return;
	toggle.addEventListener('click', () => {
		const isOpen = navbar.classList.toggle('open');
		toggle.setAttribute('aria-expanded', String(isOpen));
	});
	// Close the menu on link click (mobile UX)
	const navLinks = document.querySelectorAll('.nav-links a');
	navLinks.forEach((link) => {
		link.addEventListener('click', () => {
			navbar.classList.remove('open');
			toggle.setAttribute('aria-expanded', 'false');
		});
	});
}

function setupSlider() {
	const slidesContainer = document.querySelector('.slides');
	const prevBtn = document.querySelector('.slider-btn.prev');
	const nextBtn = document.querySelector('.slider-btn.next');
	if (!slidesContainer || !prevBtn || !nextBtn) return;

	const slides = Array.from(slidesContainer.querySelectorAll('img'));
	let currentIndex = 0;

	function updateSlide() {
		slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
	}

	prevBtn.addEventListener('click', () => {
		currentIndex = (currentIndex - 1 + slides.length) % slides.length;
		updateSlide();
	});

	nextBtn.addEventListener('click', () => {
		currentIndex = (currentIndex + 1) % slides.length;
		updateSlide();
	});

	// Optional: auto-advance every 5s
	setInterval(() => {
		currentIndex = (currentIndex + 1) % slides.length;
		updateSlide();
	}, 5000);
}

function setupBackToTop() {
	const btn = document.getElementById('backToTop');
	if (!btn) return;
	window.addEventListener('scroll', () => {
		if (window.scrollY > 300) {
			btn.classList.add('show');
		} else {
			btn.classList.remove('show');
		}
	});
	btn.addEventListener('click', () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
}

function setupFormValidation() {
	const form = document.getElementById('contactForm');
	if (!form) return;
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const nameInput = form.querySelector('#name');
		const emailInput = form.querySelector('#email');
		const messageInput = form.querySelector('#message');

		let hasError = false;

		hasError = validateRequired(nameInput, 'Please enter your name.') || hasError;
		hasError = validateRequired(emailInput, 'Please enter your email.') || hasError;
		hasError = validateRequired(messageInput, 'Please enter a message.') || hasError;

		if (!hasError) {
			alert('Thank you! Your message has been sent.');
			form.reset();
			clearErrors(form);
		}
	});

	['input', 'blur'].forEach((evt) => {
		form.addEventListener(evt, (e) => {
			const target = e.target;
			if (!(target instanceof HTMLElement)) return;
			if (target.matches('#name, #email, #message')) {
				validateRequired(target, 'This field is required.');
			}
		});
	});
}

function validateRequired(inputEl, message) {
	const formGroup = inputEl.closest('.form-group');
	const errorEl = formGroup ? formGroup.querySelector('.error') : null;
	if (!inputEl.value.trim()) {
		if (errorEl) errorEl.textContent = message;
		inputEl.setAttribute('aria-invalid', 'true');
		return true;
	} else {
		if (errorEl) errorEl.textContent = '';
		inputEl.removeAttribute('aria-invalid');
		return false;
	}
}

function clearErrors(form) {
	form.querySelectorAll('.error').forEach((el) => (el.textContent = ''));
}


