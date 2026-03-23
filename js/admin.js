let isRegistrationMode = false;

// Функції модального вікна
window.showAuthModal = () => document.getElementById('auth-modal').style.display = 'flex';
window.closeAuthModal = () => document.getElementById('auth-modal').style.display = 'none';

window.toggleAuthMode = () => {
    isRegistrationMode = !isRegistrationMode;
    document.getElementById('modal-title').innerText = isRegistrationMode ? "Реєстрація адміна" : "Вхід в систему";
    document.getElementById('auth-main-btn').innerText = isRegistrationMode ? "Зареєструватися" : "Увійти";
    document.getElementById('toggle-btn').innerText = isRegistrationMode ? "Вже є аккаунт? Увійти" : "Немає аккаунта? Реєстрація";
};

// Логіка реєстрації та входу
window.handleAuth = () => {
    const login = document.getElementById('auth-login').value;
    const pass = document.getElementById('auth-pass').value;
    let users = JSON.parse(localStorage.getItem('admin_users')) || [];

    if (!login || !pass) return alert("Заповніть всі поля!");

    if (isRegistrationMode) {
        // Реєстрація
        if (users.find(u => u.login === login)) return alert("Такий користувач вже існує!");
        users.push({ login, pass });
        localStorage.setItem('admin_users', JSON.stringify(users));
        alert("Реєстрація успішна! Тепер можете увійти.");
        toggleAuthMode(); // Перемикаємо на форму входу
    } else {
        // Вхід
        const user = users.find(u => u.login === login && u.pass === pass);
        if (user) {
            // Встановлюємо кукі
            document.cookie = "is_admin=true; path=/; max-age=3600";
            
            // МИТТЄВО показуємо адмін-панель без перезавантаження
            document.getElementById('admin-panel').style.display = 'block';
            document.getElementById('auth-modal').style.display = 'none'; // Закриваємо вікно
            document.getElementById('user-info').innerHTML = `<span>Адмін: ${login}</span> | <button onclick="logout()">Вихід</button>`;
            
            alert("Вхід виконано успішно!");
        } else {
            alert("Невірний логін або пароль!");
        }
    }
};

// Перевірка прав при завантаженні
document.addEventListener('DOMContentLoaded', () => {
    const isAdmin = document.cookie.includes("is_admin=true");
    if (isAdmin) {
        document.getElementById('admin-panel').style.display = 'block';
        document.getElementById('user-info').innerHTML = '<span>Ви увійшли як Адмін</span> | <button onclick="logout()">Вихід</button>';
    }
});

window.logout = () => {
    document.cookie = "is_admin=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    location.reload();
};

// CRUD: Додавання нової послуги адміном
window.addNewService = () => {
    const name = document.getElementById('new-service-name').value;
    const price = parseInt(document.getElementById('new-service-price').value);

    if (name && price) {
        const newService = {
            id: Date.now(),
            category: "Додано адміном",
            name: name,
            price: price
        };
        // Додаємо в масив у main.js (через глобальну змінну)
        services.push(newService);
        renderServices(services);
        alert("Послугу додано!");
    }
};