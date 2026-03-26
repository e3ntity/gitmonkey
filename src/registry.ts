import type { Feature } from "./types";
import resolveAllConversations from "./features/resolve-all-conversations";

const features: Feature[] = [resolveAllConversations];

export function getMatchingFeatures(url: string): Feature[] {
  return features.filter((f) => f.urlPattern.test(url));
}

export function getFeature(name: string): Feature | undefined {
  return features.find((f) => f.name === name);
}
