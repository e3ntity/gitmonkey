// Minimal service worker — keeps the extension lifecycle alive.
// Add background logic here as needed.
chrome.runtime.onInstalled.addListener(() => {
  console.log("GitMonkey installed");
});
