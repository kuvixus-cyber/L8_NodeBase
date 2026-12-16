const path = require('path');
const fetchData = require('./modules/fetchData');
const sortStringsIgnoringSpaces = require('./modules/sortStrings');
const { createDirAsync, writeFileAsync } = require('./modules/fsModule');

async function main() {
    const url = 'https://jsonplaceholder.typicode.com/users';
    console.log(`Загрузка пользователей из ${url}...`);

    const result = await fetchData(url);
    if (result.error) {
        console.error('Ошибка загрузки:', result.error);
        return;
    }

    const users = result.data;
    const names = users.map((user) => user.name);
    const sortedNames = sortStringsIgnoringSpaces(names);

    // Сортируем пользователей в том же порядке по имени
    const sortedUsers = [...users].sort((a, b) =>
        a.name.replace(/\s+/g, '').localeCompare(b.name.replace(/\s+/g, ''))
    );
    const emails = sortedUsers.map((user) => user.email);

    const usersDir = path.join(process.cwd(), 'users');
    await createDirAsync(usersDir);

    await writeFileAsync(path.join(usersDir, 'names.txt'), sortedNames.join('\n'));
    await writeFileAsync(path.join(usersDir, 'emails.txt'), emails.join('\n'));

    console.log('Готово! Созданы файлы users/names.txt и users/emails.txt');
}

main();
