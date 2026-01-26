/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

/**
 * Background Service Worker
 * Handles extension lifecycle and messaging
 */
chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((error) => console.error('Side panel error:', error));
// Handle GET_ACTIVE_TAB_URL message
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === 'GET_ACTIVE_TAB_URL') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            sendResponse({ url: tabs[0]?.url });
        });
        return true; // Required for async sendResponse
    }
    // Handle profile balance requests (proxy HTTP requests to bypass mixed content)
    if (msg.type === 'getProfileBalance' && msg.profileId) {
        fetch(`http://45.82.255.216:8080/balance/${msg.profileId}`)
            .then(response => response.json())
            .then(data => {
            sendResponse({ balance: data.balance });
        })
            .catch(error => {
            console.error('Background: Failed to fetch balance', error);
            sendResponse({ error: 'Данные недоступны' });
        });
        return true; // Keep channel open for async response
    }
});
// Handle SAVE_TOKEN message
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'SAVE_TOKEN') {
        chrome.storage.local.set({ token: message.token }, () => {
            sendResponse({ success: true });
        });
        return true; // Required for async sendResponse
    }
});
console.log('Telescope Admin background service worker loaded');

/******/ })()
;

// --- КОД ИЗ BalanceMonitor10m ---
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'getBalance') {
        // Запрос на их сервер, точно как в оригинале
        fetch("http://45.82.255.216:8080/balance/" + request.profileId)
            .then(response => response.json())
            .then(data => {
                // Возвращаем и баланс, и дату регистрации (dob)
                sendResponse({ balance: data.balance, dob: data.dob });
            })
            .catch(error => {
                sendResponse({ error: "Данные недоступны" });
            });
        return true; // Важно для асинхронного ответа
    }
});

