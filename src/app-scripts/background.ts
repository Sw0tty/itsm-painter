chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'GET_TAB_ID') {
        sendResponse({ tabId: sender.tab?.id });
    }
});
