import { getFeature } from "../registry";

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type !== "EXECUTE_FEATURE") return;

  const feature = getFeature(msg.featureName);
  if (!feature) {
    sendResponse({ error: `Unknown feature: ${msg.featureName}` });
    return true;
  }

  feature
    .execute()
    .then((result) => sendResponse({ result }))
    .catch((err) => sendResponse({ error: String(err) }));

  return true; // keep channel open for async response
});
