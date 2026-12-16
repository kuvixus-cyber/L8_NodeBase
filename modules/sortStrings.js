/**
 * Сортирует массив строк, не учитывая пробелы.
 * @param {string[]} strings
 * @returns {string[]}
 */
function sortStringsIgnoringSpaces(strings) {
    return [...strings].sort((a, b) => {
        const cleanA = a.replace(/\s+/g, '');
        const cleanB = b.replace(/\s+/g, '');
        return cleanA.localeCompare(cleanB);
    });
}

module.exports = sortStringsIgnoringSpaces;
