/**
 * Загружает данные по URL и возвращает состояние загрузки.
 * @param {string} url
 * @returns {Promise<{ data: any[], isLoading: boolean, error: string | null }>}
 */
async function fetchData(url) {
    const state = {
        data: [],
        isLoading: true,
        error: null,
    };

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        state.data = await response.json();
        state.isLoading = false;
    } catch (err) {
        state.error = err.message;
        state.isLoading = false;
    }

    return state;
}

module.exports = fetchData;
