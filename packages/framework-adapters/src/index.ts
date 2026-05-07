import { scan, RenderScopeOptions } from '@renderscope/core-scan';
import { initOverlay } from '@renderscope/overlay-renderer';
import { initDevTools } from '@renderscope/devtools-ui';

export const initRenderScope = (options?: Partial<RenderScopeOptions>) => {
  if (typeof window === 'undefined') return;
  
  if (process.env.NODE_ENV === 'production' && !options?.dangerouslyForceRunInProduction) {
    console.warn('RenderScope is disabled in production. Pass `dangerouslyForceRunInProduction: true` to override.');
    return;
  }

  scan(options);
  initOverlay();
  initDevTools();
};
