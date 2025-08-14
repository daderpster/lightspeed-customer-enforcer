// Background script only handles messages if needed. All UI logic is handled in the content script.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Add background logic here if needed in the future
    sendResponse({ status: 'noop' });
});