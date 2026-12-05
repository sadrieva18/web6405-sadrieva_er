class UserData {
    constructor(name, password, agreement) {
        this.name = name;
        this.password = password;
        this.agreement = agreement;
    }

    printToConsole() {
        console.log("%c=== Данные авторизации ===", "color: #7c5cbf; font-weight: bold;");
        console.log(`Имя: ${this.name}`);
        console.log(`Пароль: ${this.password}`);
        console.log(`Согласие на обработку: ${this.agreement ? "Да" : "Нет"}`);
        console.log("===========================");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const nameVal = document.getElementById('username').value;
        const passVal = document.getElementById('password').value;
        const agreeVal = document.getElementById('agreement').checked;
        const user = new UserData(nameVal, passVal, agreeVal);

        user.printToConsole();
    });
});