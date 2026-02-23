document.addEventListener('DOMContentLoaded', () => {
    // Search Functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.querySelector('.search-btn');
    const clearBtn = document.querySelector('.clear-btn');

    const handleSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            console.log(`Searching for: ${query}`);
            alert(`Buscando recomendaciones para: ${query}`);

            // Basic filtering logic for demonstration
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    };

    const handleClear = () => {
        searchInput.value = '';
        console.log('Search cleared');
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => card.style.display = 'block');
    };

    if (searchBtn) searchBtn.addEventListener('click', handleSearch);
    if (clearBtn) clearBtn.addEventListener('click', handleClear);

    // Form Validation (Contact Page)
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.querySelector('#name').value;
            const email = document.querySelector('#email').value;
            const message = document.querySelector('#message').value;

            if (name && email && message) {
                alert(`¡Gracias, ${name}! Hemos recibido tu mensaje.`);
                contactForm.reset();
            } else {
                alert('Por favor, completa todos los campos.');
            }
        });
    }
});