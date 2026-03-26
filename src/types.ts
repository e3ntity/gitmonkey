export interface Feature {
  name: string;
  description: string;
  urlPattern: RegExp;
  execute: () => Promise<string>;
}
