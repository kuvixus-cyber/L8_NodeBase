const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const SERVICE_NAMES = new Set([
    'node_modules',
    '.git',
    '.gitignore',
    '.env',
    '.env.production',
    '.env.development',
    '.env.domain',
    'package.json',
    'package-lock.json',
]);

// 1. Запись в файл
function writeFileSync(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf-8');
}
async function writeFileAsync(filePath, data) {
    await fsp.writeFile(filePath, data, 'utf-8');
}

// 2. Чтение из файла
function readFileSync(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
}
async function readFileAsync(filePath) {
    return await fsp.readFile(filePath, 'utf-8');
}

// 3. Изменение информации в файле (полное удаление и запись новой)
function updateFileSync(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf-8');
}
async function updateFileAsync(filePath, newData) {
    await fsp.writeFile(filePath, newData, 'utf-8');
}

// 4. Удаление информации из файла
function clearFileSync(filePath) {
    fs.writeFileSync(filePath, '', 'utf-8');
}
async function clearFileAsync(filePath) {
    await fsp.writeFile(filePath, '', 'utf-8');
}

// 5. Удаление шума из файла (удаляет все цифры, большие буквы переводит в маленькие)
function cleanNoise(content) {
    return content.replace(/\d+/g, '').toLowerCase();
}
function cleanFileNoiseSync(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    fs.writeFileSync(filePath, cleanNoise(content), 'utf-8');
}
async function cleanFileNoiseAsync(filePath) {
    const content = await fsp.readFile(filePath, 'utf-8');
    await fsp.writeFile(filePath, cleanNoise(content), 'utf-8');
}

// 6. Копирование файла в другой
function copyFileSync(srcPath, destPath) {
    fs.copyFileSync(srcPath, destPath);
}
async function copyFileAsync(srcPath, destPath) {
    await fsp.copyFile(srcPath, destPath);
}

// 7. Создание папки
function createDirSync(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
}
async function createDirAsync(dirPath) {
    await fsp.mkdir(dirPath, { recursive: true });
}

// 8. Удаление папки
function removeDirSync(dirPath) {
    fs.rmSync(dirPath, { recursive: true, force: true });
}
async function removeDirAsync(dirPath) {
    await fsp.rm(dirPath, { recursive: true, force: true });
}

// 9. Вывод путей ко всем файлам в текущем проекте, за исключением служебных
function getAllProjectFilesSync(rootDir = process.cwd()) {
    const results = [];
    function walk(currentDir) {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            if (SERVICE_NAMES.has(entry.name)) continue;
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else {
                results.push(fullPath);
            }
        }
    }
    walk(rootDir);
    return results;
}

async function getAllProjectFilesAsync(rootDir = process.cwd()) {
    const results = [];
    async function walk(currentDir) {
        const entries = await fsp.readdir(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            if (SERVICE_NAMES.has(entry.name)) continue;
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                await walk(fullPath);
            } else {
                results.push(fullPath);
            }
        }
    }
    await walk(rootDir);
    return results;
}

// 10. Удаление всех файлов и папок в текущем проекте, за исключением служебных
function cleanProjectSync(rootDir = process.cwd()) {
    const entries = fs.readdirSync(rootDir, { withFileTypes: true });
    for (const entry of entries) {
        if (SERVICE_NAMES.has(entry.name)) continue;
        const fullPath = path.join(rootDir, entry.name);
        fs.rmSync(fullPath, { recursive: true, force: true });
    }
}

async function cleanProjectAsync(rootDir = process.cwd()) {
    const entries = await fsp.readdir(rootDir, { withFileTypes: true });
    for (const entry of entries) {
        if (SERVICE_NAMES.has(entry.name)) continue;
        const fullPath = path.join(rootDir, entry.name);
        await fsp.rm(fullPath, { recursive: true, force: true });
    }
}

module.exports = {
    writeFileSync,
    writeFileAsync,
    readFileSync,
    readFileAsync,
    updateFileSync,
    updateFileAsync,
    clearFileSync,
    clearFileAsync,
    cleanFileNoiseSync,
    cleanFileNoiseAsync,
    copyFileSync,
    copyFileAsync,
    createDirSync,
    createDirAsync,
    removeDirSync,
    removeDirAsync,
    getAllProjectFilesSync,
    getAllProjectFilesAsync,
    cleanProjectSync,
    cleanProjectAsync,
};
