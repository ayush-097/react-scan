import { injectDevtoolsHook } from './fiber';
import { store } from './store';
import { RenderScopeOptions, RenderEvent } from './types';

let isInitialized = false;

export const scan = (options?: Partial<RenderScopeOptions>) => {
  if (isInitialized) {
    if (options) store.setOptions(options);
    return;
  }

  if (options) store.setOptions(options);
  
  injectDevtoolsHook();
  isInitialized = true;
  console.log('RenderScope core initialized.');
};

export const useScan = (options?: Partial<RenderScopeOptions>) => {
  // Ideally this would be a React hook that calls scan()
  // But since we want to initialize early, we just call scan directly
  scan(options);
};

export const setOptions = (options: Partial<RenderScopeOptions>) => {
  store.setOptions(options);
};

export const getOptions = (): RenderScopeOptions => {
  return store.getState().options;
};

export const onRender = (callback: (event: RenderEvent) => void): (() => void) => {
  return store.subscribe(callback);
};

export * from './types';
export * from './constants';
