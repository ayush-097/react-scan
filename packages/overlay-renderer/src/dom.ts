import { FiberNode } from '@renderscope/core-scan';

const HOST_COMPONENT = 5;

export const findDOMNode = (fiber: FiberNode): HTMLElement | null => {
  if (!fiber) return null;

  if (fiber.tag === HOST_COMPONENT && fiber.stateNode instanceof HTMLElement) {
    return fiber.stateNode;
  }

  if (fiber.child) {
    const childResult = findDOMNode(fiber.child);
    if (childResult) return childResult;
  }

  return null;
};
