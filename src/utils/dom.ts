import { sleep } from "./delay";

export function waitForElements(
  selector: string,
  timeout = 5000
): Promise<NodeListOf<Element>> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelectorAll(selector);
    if (existing.length) return resolve(existing);

    const timer = setTimeout(() => {
      observer.disconnect();
      reject(new Error(`waitForElements("${selector}") timed out`));
    }, timeout);

    const observer = new MutationObserver(() => {
      const els = document.querySelectorAll(selector);
      if (!els.length) return;
      observer.disconnect();
      clearTimeout(timer);
      resolve(els);
    });

    observer.observe(document.body, { childList: true, subtree: true });
  });
}

export async function clickAll(
  selector: string,
  delayMs = 300
): Promise<number> {
  const buttons = document.querySelectorAll<HTMLElement>(selector);
  for (const btn of buttons) {
    btn.click();
    if (delayMs) await sleep(delayMs);
  }
  return buttons.length;
}

export async function clickAllByText(
  text: string,
  delayMs = 300
): Promise<number> {
  const buttons = [...document.querySelectorAll<HTMLElement>("button")]
    .filter((btn) => btn.textContent?.trim().includes(text) && !btn.hidden);
  for (const btn of buttons) {
    btn.click();
    if (delayMs) await sleep(delayMs);
  }
  return buttons.length;
}

export async function pollUntilGone(
  selector: string,
  timeout = 10000
): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (!document.querySelector(selector)) return;
    await sleep(500);
  }
}
