import type { Feature } from "../types";
import { clickAllByText, pollUntilGone } from "../utils/dom";
import { sleep } from "../utils/delay";

const PAGINATION_BTN = ".ajax-pagination-btn";

const resolveAllConversations: Feature = {
  name: "Resolve All Conversations",
  description: "Resolve all review conversations in a PR",
  urlPattern: /github\.com\/.+\/pull\/\d+/,

  async execute() {
    // Expand hidden threads
    let loadMore = document.querySelectorAll<HTMLElement>(PAGINATION_BTN);
    while (loadMore.length) {
      loadMore.forEach((btn) => btn.click());
      await pollUntilGone(PAGINATION_BTN);
      await sleep(500);
      loadMore = document.querySelectorAll<HTMLElement>(PAGINATION_BTN);
    }

    const count = await clickAllByText("Resolve conversation", 300);
    return count ? `Resolved ${count} conversations` : "No conversations to resolve";
  },
};

export default resolveAllConversations;
