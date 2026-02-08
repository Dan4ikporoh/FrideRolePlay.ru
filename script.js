document.addEventListener('DOMContentLoaded', () => {
    // --- Анимация полос онлайна ---
    const progressBars = document.querySelectorAll('.player-progress');
    progressBars.forEach(bar => {
        const percent = bar.getAttribute('data-percent');
        // Небольшая задержка для красивого эффекта при загрузке
        setTimeout(() => {
            bar.style.width = percent + '%';
        }, 300);
    });

    // --- Логика модального окна ---
    const loginModalBtn = document.getElementById('login-modal-btn');
    const loginModal = document.getElementById('login-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const loginForm = document.getElementById('login-form');

    if (loginModalBtn && loginModal && closeModalBtn) {
        // Открыть модальное окно
        loginModalBtn.addEventListener('click', () => {
            loginModal.classList.add('active');
        });

        // Закрыть модальное окно по кнопке
        closeModalBtn.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });

        // Закрыть модальное окно по клику на фон
        loginModal.addEventListener('click', (event) => {
            if (event.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
    }

    // --- Обработка форм (предотвращение перезагрузки) ---
    if(loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Отменяем стандартное поведение формы
            alert('Вход выполнен (демонстрация)!');
            loginModal.classList.remove('active'); // Закрываем окно после "входа"
        });
    }

    const donationForm = document.getElementById('donation-form');
    if(donationForm) {
        donationForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Спасибо за пожертвование (демонстрация)!');
            donationForm.reset(); // Очищаем поля формы
        });
    }
});
