import { onRender, RenderEvent } from '@renderscope/core-scan';
import { findDOMNode } from './dom';
import { addHighlight } from './canvas';

let unsubscribe: (() => void) | null = null;

export const initOverlay = () => {
  if (unsubscribe) return;
  if (typeof window === 'undefined') return;

  unsubscribe = onRender((event: RenderEvent) => {
    const domNode = findDOMNode(event.fiber);
    if (domNode) {
      addHighlight(domNode, event.componentName, event.renderCount);
    }
  });

  console.log('RenderScope overlay initialized.');
};

export const disableOverlay = () => {
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }
};
