document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const currentAccordion = header.parentElement;
            const isOpen = currentAccordion.classList.contains('open');

            document.querySelectorAll('.project-accordion').forEach(item => {
                item.classList.remove('open');
                const icon = item.querySelector('.icon');
                if (icon) icon.textContent = '+';
            }); 
        

        if (!isOpen) {
            currentAccordion.classList.add('open');
            const icon = header.querySelector('.icon');
            if (icon) icon.textContent = '-';
        }
    });
});
});


const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        const nameInput = contactForm.querySelector('#name');
        const messageInput = contactForm.querySelector('#message');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        if (nameInput && nameInput.value.trim() === '') {
            event.preventDefault();
            nameInput.focus();
            return;
        }

        if (messageInput && messageInput.value.trim() === '') {
            event.preventDefault();
            messageInput.focus();
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Versturen...';
        }
    });
}