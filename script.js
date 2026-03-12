// Логика для всех страниц
document.addEventListener('DOMContentLoaded', () => {
    console.log("Manhart Site Loaded");

    // Обработка кнопок в каталоге
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.getAttribute('data-item');
            alert(`Товар "${item}" добавлен в корзину!`);
        });
    });

    // Обработка формы контактов
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо! Наш менеджер свяжется с вами для уточнения деталей тюнинга.');
            contactForm.reset();
        });
    }
});