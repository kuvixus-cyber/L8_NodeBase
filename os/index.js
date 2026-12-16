const os = require('os');
require('dotenv').config();

function getOSInfo() {
    console.log('=== Информация об ОС ===');
    console.log('Платформа:', os.platform());
    console.log('Свободная память (байт):', os.freemem());
    console.log('Главная директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()));
}

function isFreeMemoryMoreThan4GB() {
    const fourGB = 4 * 1024 * 1024 * 1024;
    const isMore = os.freemem() > fourGB;
    console.log(`Свободная память > 4GB: ${isMore}`);
    return isMore;
}

function getOSInfoWithAccess() {
    const mode = process.env.MODE;
    if (mode === 'admin') {
        getOSInfo();
    } else {
        console.log(`Доступ запрещен. Текущий режим: ${mode || 'не задан'} (требуется admin)`);
    }
}

module.exports = {
    getOSInfo,
    isFreeMemoryMoreThan4GB,
    getOSInfoWithAccess,
};
