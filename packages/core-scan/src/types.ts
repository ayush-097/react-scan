export interface RenderScopeOptions {
  enabled: boolean;
  dangerouslyForceRunInProduction?: boolean;
  trackContext?: boolean;
  trackUnstableProps?: boolean;
}

export interface FiberNode {
  tag: number;
  key: null | string;
  elementType: any;
  type: any;
  stateNode: any;
  return: FiberNode | null;
  child: FiberNode | null;
  sibling: FiberNode | null;
  index: number;
  ref: any;
  pendingProps: any;
  memoizedProps: any;
  updateQueue: any;
  memoizedState: any;
  dependencies: any;
  mode: number;
  flags: number;
  subtreeFlags: number;
  deletions: FiberNode[] | null;
  alternate: FiberNode | null;
  actualDuration?: number;
  actualStartTime?: number;
  treeBaseDuration?: number;
}

export interface RenderEvent {
  componentName: string;
  renderTimeMs: number;
  renderCount: number;
  reasons: string[];
  fiber: FiberNode;
  timestamp: number;
}

export interface StoreState {
  options: RenderScopeOptions;
  renderCountMap: WeakMap<any, number>;
}

export interface CoreStore {
  subscribe: (listener: (event: RenderEvent) => void) => () => void;
  emit: (event: RenderEvent) => void;
  getState: () => StoreState;
  setOptions: (options: Partial<RenderScopeOptions>) => void;
}
