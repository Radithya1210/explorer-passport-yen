declare module 'react-scroll' {
  interface ScrollOptions {
    duration?: number;
    delay?: number;
    smooth?: boolean | string;
    offset?: number;
  }

  export const scroller: {
    scrollTo(target: string, options?: ScrollOptions): void;
  };
}
