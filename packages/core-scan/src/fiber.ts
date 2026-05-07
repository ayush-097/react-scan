import { CONSTANTS } from './constants';
import { store } from './store';
import { FiberNode, RenderEvent } from './types';
import { detectReasons } from './compare';

export const getComponentName = (fiber: FiberNode): string => {
  if (typeof fiber.type === 'string') return fiber.type;
  if (typeof fiber.type === 'function') return fiber.type.displayName || fiber.type.name || 'Unknown';
  if (fiber.type && fiber.type.render) return fiber.type.render.displayName || fiber.type.render.name || 'Unknown';
  return 'Unknown';
};

const hasPerformedWork = (flags: number): boolean => {
  // In React 18, PerformedWork is 1. We'll check if the bit is set.
  return (flags & 1) === 1 || (flags & 2) === 2 || (flags & 4) === 4;
};

export const handleCommitFiberRoot = (fiberRoot: any) => {
  const state = store.getState();
  if (!state.options.enabled) return;

  const traverse = (node: FiberNode) => {
    // Basic check if node has alternate (rendered before) and has performed work
    if (node.alternate && hasPerformedWork(node.flags)) {
        const prevProps = node.alternate.memoizedProps;
        const nextProps = node.memoizedProps;
        
        const reasons = detectReasons(prevProps, nextProps);
        
        // Even if no prop changed, state or context might have changed.
        if (reasons.length === 0 && prevProps !== nextProps) {
           reasons.push(CONSTANTS.RENDER_REASON_STATE);
        }

        // Generate event for host components and composites
        if (getComponentName(node) !== 'Unknown' && getComponentName(node) !== 'Fragment') {
            const count = (state.renderCountMap.get(node.type) || 0) + 1;
            state.renderCountMap.set(node.type, count);

            const event: RenderEvent = {
                componentName: getComponentName(node),
                renderTimeMs: node.actualDuration || 0,
                renderCount: count,
                reasons,
                fiber: node,
                timestamp: Date.now()
            };
            store.emit(event);
        }
    }

    if (node.child) traverse(node.child);
    if (node.sibling) traverse(node.sibling);
  };

  if (fiberRoot.current) {
      traverse(fiberRoot.current);
  }
};

export const injectDevtoolsHook = () => {
  if (typeof window === 'undefined') return;

  const globalHook = (window as any)[CONSTANTS.DEVTOOLS_HOOK_NAME];
  if (!globalHook) {
    console.warn('RenderScope: React DevTools hook not found. RenderScope may not work correctly.');
    return;
  }

  const originalOnCommitFiberRoot = globalHook.onCommitFiberRoot;
  globalHook.onCommitFiberRoot = (...args: any[]) => {
    try {
      handleCommitFiberRoot(args[1]);
    } catch (e) {
      console.error('RenderScope: Error in fiber instrumentation', e);
    }
    if (originalOnCommitFiberRoot) {
      return originalOnCommitFiberRoot(...args);
    }
  };
};
