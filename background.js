// Listen for events and manage extension state
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Example: Listen for messages from other parts of the extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "log") {
    console.log("Message received:", request.data);
  }
});