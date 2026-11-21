// Класс, который хранит данные (Требование №6)
class UserData {
    constructor(name, password, agreement) {
        this.name = name;
        this.password = password;
        this.agreement = agreement;
    }

    // Метод форматированного вывода в консоль
    printToConsole() {
        console.log("%c=== Данные авторизации ===", "color: #7c5cbf; font-weight: bold;");
        console.log(`Имя: ${this.name}`);
        console.log(`Пароль: ${this.password}`);
        console.log(`Согласие на обработку: ${this.agreement ? "Да" : "Нет"}`);
        console.log("===========================");
    }
}

// Ждем, пока загрузится страница
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');

    // Вешаем обработчик на отправку формы
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Отменяем перезагрузку страницы

        // Получаем данные из полей
        const nameVal = document.getElementById('username').value;
        const passVal = document.getElementById('password').value;
        const agreeVal = document.getElementById('agreement').checked;

        // Создаем новый объект на основе класса
        const user = new UserData(nameVal, passVal, agreeVal);

        // Вызываем метод, который печатает в консоль
        user.printToConsole();
    });
});