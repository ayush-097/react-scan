import { CoreStore, RenderEvent, StoreState } from './types';

const listeners = new Set<(event: RenderEvent) => void>();

const state: StoreState = {
  options: {
    enabled: true,
    dangerouslyForceRunInProduction: false,
    trackContext: true,
    trackUnstableProps: true,
  },
  renderCountMap: new WeakMap<any, number>(),
};

export const store: CoreStore = {
  subscribe: (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  emit: (event) => {
    listeners.forEach((listener) => listener(event));
  },
  getState: () => state,
  setOptions: (options) => {
    state.options = { ...state.options, ...options };
  },
};
