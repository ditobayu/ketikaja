declare module "latex.js" {
  export class HtmlGenerator {
    constructor(options?: { hyphenate?: boolean; [key: string]: unknown });
  }
  export function parse(
    src: string,
    options?: { generator?: HtmlGenerator; [key: string]: unknown },
  ): {
    domFragment(): DocumentFragment;
  };
}
