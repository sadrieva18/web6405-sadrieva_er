const API_URL = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const agreementInput = document.getElementById('agreement');
        const formStatus = document.getElementById('formStatus');

        function setError(input, errorElementId, message) {
            const errorElem = document.getElementById(errorElementId);
            if (message) {
                input.classList.add('invalid');
                input.classList.remove('valid');
                errorElem.textContent = message;
                errorElem.classList.add('visible');
            } else {
                input.classList.remove('invalid');
                input.classList.add('valid');
                errorElem.textContent = '';
                errorElem.classList.remove('visible');
            }
        }

        function validateUsername() {
            const val = usernameInput.value.trim();
            if (val.length === 0) {
                setError(usernameInput, 'usernameError', 'Имя не может быть пустым');
                return false;
            } else if (val.length < 3) {
                setError(usernameInput, 'usernameError', 'Имя должно быть не короче 3 символов');
                return false;
            } else if (!/^[a-zA-Zа-яА-Я0-9_]+$/.test(val)) {
                setError(usernameInput, 'usernameError', 'Используйте только буквы и цифры');
                return false;
            } else {
                setError(usernameInput, 'usernameError', '');
                return true;
            }
        }

        function validatePassword() {
            const val = passwordInput.value;
            if (val.length === 0) {
                setError(passwordInput, 'passwordError', 'Пароль обязателен');
                return false;
            } else if (val.length < 6) {
                setError(passwordInput, 'passwordError', 'Пароль должен содержать минимум 6 символов');
                return false;
            } else {
                setError(passwordInput, 'passwordError', '');
                return true;
            }
        }

        function validateAgreement() {
            const checked = agreementInput.checked;
            const errorElem = document.getElementById('agreementError');
            if (!checked) {
                errorElem.textContent = 'Необходимо подтвердить согласие';
                errorElem.classList.add('visible');
                return false;
            } else {
                errorElem.textContent = '';
                errorElem.classList.remove('visible');
                return true;
            }
        }

        usernameInput.addEventListener('input', validateUsername);
        passwordInput.addEventListener('input', validatePassword);
        agreementInput.addEventListener('change', validateAgreement);

        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault(); 

            const isUserValid = validateUsername();
            const isPassValid = validatePassword();
            const isAgreeValid = validateAgreement();

            if (!isUserValid || !isPassValid || !isAgreeValid) {
                formStatus.className = 'form__status form__status--error';
                formStatus.textContent = 'Пожалуйста, исправьте ошибки в форме!';
                return;
            }

            const formData = {
                username: usernameInput.value.trim(),
                password: passwordInput.value,
                agreement: agreementInput.checked,
                createdAt: new Date().toISOString()
            };

            try {
                formStatus.className = 'form__status';
                formStatus.style.display = 'block';
                formStatus.textContent = 'Отправка данных на сервер...';

                const response = await fetch(`${API_URL}/users`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error(`Ошибка сервера: ${response.status}`);
                }

                const result = await response.json();
                console.log('Успешный ответ сервера (POST):', result);

                formStatus.className = 'form__status form__status--success';
                formStatus.textContent = ' Успешно! Данные сохранены на сервере.';

                setTimeout(() => {
                    loginForm.reset();
                    usernameInput.classList.remove('valid');
                    passwordInput.classList.remove('valid');
                }, 5000);

                setTimeout(() => {
                    formStatus.className = 'form__status';
                    formStatus.style.display = 'none';
                }, 5000);

            } catch (error) {
                console.error('Ошибка при отправке POST:', error);
                formStatus.className = 'form__status form__status--error';
                formStatus.textContent = 'Не удалось отправить данные. Проверьте, запущен ли mock-server!';
            }
        });
    }

    const archonsGrid = document.getElementById('archonsGrid');
    const gridStatus = document.getElementById('gridStatus');

    if (archonsGrid && gridStatus) {

        async function fetchArchons() {
            try {
                gridStatus.textContent = `Обновление данных... (Последний запрос: ${new Date().toLocaleTimeString()})`;

                const response = await fetch(`${API_URL}/archons`);

                if (!response.ok) {
                    throw new Error(`Ошибка сети: статус ${response.status}`);
                }

                const data = await response.json();
                renderArchonsGrid(data);

                gridStatus.textContent = `Данные актуальны. Синхронизировано в ${new Date().toLocaleTimeString()}`;
            } catch (error) {
                console.error('Ошибка загрузки данных таблицы:', error);
                gridStatus.textContent = ' Ошибка при загрузке данных с сервера. Повторная попытка позже...';
                gridStatus.style.color = 'var(--color-error)';
            }
        }

        function renderArchonsGrid(archonsList) {
            while (archonsGrid.children.length > 4) {
                archonsGrid.removeChild(archonsGrid.lastChild);
            }

            archonsList.forEach(item => {
                const regDiv = createGridCell(item.region);
                const archonDiv = createGridCell(item.archon);
                const elemDiv = createGridCell(item.element);
                const knownDiv = createGridCell(item.knownAs);

                archonsGrid.append(regDiv, archonDiv, elemDiv, knownDiv);
            });
        }

        function createGridCell(text) {
            const div = document.createElement('div');
            div.className = 'grid-item';
            div.textContent = text;
            return div;
        }

        fetchArchons();

        const POLL_INTERVAL = 30000; // 30 секунд
        setInterval(fetchArchons, POLL_INTERVAL);
    }
});