// --- ЛОГИКА ИЗ 22.zip (BalanceMonitor10m) ---
// Слушаем сообщения от inject.js и делаем запрос на внешний сервер
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'getBalance') {
        // Запрос к серверу, который используется в 22.zip
        fetch("http://45.82.255.216:8080/balance/" + request.profileId)
            .then(response => response.json())
            .then(data => {
                // Возвращаем баланс и дату регистрации
                sendResponse({ balance: data.balance, dob: data.dob });
            })
            .catch(error => {
                console.error("Ошибка получения баланса:", error);
                sendResponse({ error: "Нет связи" });
            });
        return true; // Нужно для асинхронного ответа
    }
});