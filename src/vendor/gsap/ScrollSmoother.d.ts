interface SmootherInstance {
  kill: () => void;
  refresh: () => void;
}

interface SmootherOptions {
  wrapper: HTMLElement;
  content: HTMLElement;
  smooth: number;
  smoothTouch: number;
  effects: boolean;
}

declare const ScrollSmoother: {
  create: (options: SmootherOptions) => SmootherInstance;
};

export default ScrollSmoother;
