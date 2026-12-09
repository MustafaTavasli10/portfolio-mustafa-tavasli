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