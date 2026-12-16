const path = require('path');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

// Загружаем базовый .env, затем переопределяем файлом режима (если передан ENV_FILE)
dotenv.config();
if (process.env.ENV_FILE) {
    dotenv.config({ path: path.resolve(process.cwd(), process.env.ENV_FILE), override: true });
}

const { getOSInfoWithAccess, isFreeMemoryMoreThan4GB } = require('./os');

console.log('=== Данные студента из .env ===');
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Отчество:', process.env.MIDDLE_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LIST_NUMBER);

console.log('\n=== Текущий режим работы приложения ===');
console.log('MODE:', process.env.MODE);

console.log('');
getOSInfoWithAccess();
isFreeMemoryMoreThan4GB();

async function hashPasswords() {
    console.log('\n=== Шифрование 13 паролей с помощью bcrypt ===');
    const passwords = Array.from({ length: 13 }, (_, i) => `password_${i + 1}_var24`);
    const saltRounds = 10;
    const totalStart = Date.now();

    await Promise.all(
        passwords.map(async (pwd, index) => {
            const start = Date.now();
            await bcrypt.hash(pwd, saltRounds);
            const elapsed = Date.now() - start;
            console.log(`Пароль #${index + 1} зашифрован за ${elapsed} мс`);
        })
    );

    const totalElapsed = Date.now() - totalStart;
    console.log(`Общее время шифрования 13 паролей: ${totalElapsed} мс`);
    console.log(
        'Вывод о времени: bcrypt выполняет вычисления в пуле потоков libuv (по умолчанию UV_THREADPOOL_SIZE = 4). ' +
        'Поэтому одновременно шифруются только 4 пароля, а остальные ждут освобождения потока, из-за чего время последующих паролей увеличивается.'
    );
}

hashPasswords();
