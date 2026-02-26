document.addEventListener("DOMContentLoaded", () => {
  // --- НАВИГАЦИЯ ---
  const navButtons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navButtons.forEach((b) => b.classList.remove("active"));
      pages.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document
        .getElementById(btn.getAttribute("data-target"))
        .classList.add("active");
    });
  });

  // --- БАЛАНС ---
  const balanceEl = document.getElementById("balance");
  const loaderEl = document.getElementById("loader");
  const statusEl = document.getElementById("status");
  const scanBtn = document.getElementById("scanBtn");

  async function refreshData() {
    // UI: Показываем, что начали работу
    loaderEl.style.display = "block";
    balanceEl.style.display = "none";
    statusEl.innerText = "Ищу вкладку...";
    statusEl.style.color = "blue";
    scanBtn.disabled = true;

    try {
      // 1. Ищем вкладку
      const tabs = await chrome.tabs.query({ url: "*://alpha.date/*" });

      // ЛОГ: Сколько вкладок нашли
      console.log("Найдено вкладок:", tabs.length);

      if (!tabs || tabs.length === 0) {
        throw new Error("Сайт Alpha.Date не открыт!");
      }

      // Берем активную вкладку
      const targetTab = tabs.find((t) => t.active) || tabs[0];
      console.log("Целевая вкладка ID:", targetTab.id);

      statusEl.innerText = `Связь с ID ${targetTab.id}...`;

      // 2. Отправляем сообщение
      chrome.tabs.sendMessage(
        targetTab.id,
        { type: "GET_BALANCE_SAFE" },
        (response) => {
          scanBtn.disabled = false;

          // ПРОВЕРКА ОШИБОК СВЯЗИ
          if (chrome.runtime.lastError) {
            console.error("Ошибка связи:", chrome.runtime.lastError);

            // ВЫВОДИМ ОШИБКУ НА ЭКРАН
            statusEl.innerHTML = `<b>ОШИБКА СВЯЗИ:</b><br>${chrome.runtime.lastError.message}<br>Попробуй обновить страницу чата (F5)`;
            statusEl.style.color = "red";
            loaderEl.style.display = "none";
            return;
          }

          if (!response) {
            statusEl.innerText = "Скрипт не ответил (пусто).";
            statusEl.style.color = "red";
            loaderEl.style.display = "none";
            return;
          }

          if (response.error) {
            statusEl.innerText = "Ошибка API: " + response.error;
            statusEl.style.color = "red";
            loaderEl.style.display = "none";
            return;
          }

          // УСПЕХ!
          loaderEl.style.display = "none";
          balanceEl.style.display = "block";
          balanceEl.innerText = `$${response.total.toFixed(2)}`;

          if (response.cached) {
            statusEl.innerText = "Данные из кэша (30 сек)";
            statusEl.style.color = "#ECC94B";
          } else {
            const now = new Date();
            statusEl.innerText = `Обновлено: ${now.toLocaleTimeString()}`;
            statusEl.style.color = "#48BB78";
          }
        },
      );
    } catch (err) {
      scanBtn.disabled = false;
      loaderEl.style.display = "none";
      statusEl.innerText = err.message;
      statusEl.style.color = "red";
      console.error(err);
    }
  }

  scanBtn.addEventListener("click", refreshData);
  refreshData();

  // --- 3. НАСТРОЙКИ (SETTINGS) ---

  const blurCheckbox = document.getElementById("opt-blur");
  const saveSettingsBtn = document.getElementById("saveSettingsBtn");
  const SETTINGS_KEY = "telescopeSettings";

  // 1. Загружаем настройки при открытии
  function loadSettings() {
    chrome.storage.local.get(SETTINGS_KEY, (result) => {
      const settings = result[SETTINGS_KEY] || {}; // Если пусто, берем пустой объект

      // Устанавливаем галочку в зависимости от сохраненных данных
      // Если настройки нет, по умолчанию false (выключено)
      blurCheckbox.checked = settings.blurChatMedia === true;

      console.log("Настройки загружены:", settings);
    });
  }

  // Загружаем сразу
  loadSettings();

  // 2. Функция сохранения
  function saveSettings() {
    // Сначала получаем текущие, чтобы не стереть что-то важное
    chrome.storage.local.get(SETTINGS_KEY, (result) => {
      const currentSettings = result[SETTINGS_KEY] || {};

      // Обновляем только наши поля
      const newSettings = {
        ...currentSettings,
        blurChatMedia: blurCheckbox.checked,
      };

      // Сохраняем обратно
      chrome.storage.local.set({ [SETTINGS_KEY]: newSettings }, () => {
        // Визуальное подтверждение
        const originalText = saveSettingsBtn.innerText;
        saveSettingsBtn.innerText = "✅ Сохранено!";
        saveSettingsBtn.style.background = "#48BB78";
        saveSettingsBtn.style.color = "white";

        setTimeout(() => {
          saveSettingsBtn.innerText = originalText;
          saveSettingsBtn.style.background = "#F0FFF4";
          saveSettingsBtn.style.color = "#2F855A";
        }, 1500);

        console.log("Настройки сохранены:", newSettings);
      });
    });
  }

  // Сохраняем при клике на кнопку
  saveSettingsBtn.addEventListener("click", saveSettings);

  // (Опционально) Можно сохранять сразу при переключении тумблера
  blurCheckbox.addEventListener("change", saveSettings);
});
