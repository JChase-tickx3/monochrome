document.addEventListener('DOMContentLoaded', () => {

    // Ищем элементы по КЛАССАМ (с точкой), а не по ID
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav'); 
    const navLinks = document.querySelectorAll('.nav__link');

    // Делаем проверку, чтобы избежать ошибок, если элементов нет на странице
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
            burger.classList.toggle('active'); // Переключаем класс и на самом бургере для анимации
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            if (burger) {
                burger.classList.remove('active');
            }
        });
    });

    // --- Твой код формы ниже оставляем без изменений ---
    const form = document.getElementById('leadForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const nameGroup = document.getElementById('nameGroup');
    const phoneGroup = document.getElementById('phoneGroup');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            if (nameInput.value.trim().length < 2) {
                nameGroup.classList.add('error');
                nameInput.classList.add('error');
                isValid = false;
            } else {
                nameGroup.classList.remove('error');
                nameInput.classList.remove('error');
            }

            if (phoneInput.value.trim() === '') {
                phoneGroup.classList.add('error');
                phoneInput.classList.add('error');
                isValid = false;
            } else {
                phoneGroup.classList.remove('error');
                phoneInput.classList.remove('error');
            }

            if (isValid) {
                alert('Заявка успешно отправлена!');
                form.reset();
            }
        });
    }
});