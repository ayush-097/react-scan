# RenderScope

RenderScope is a production-grade open-source developer tooling package that automatically detects, visualizes, and reports React rendering performance issues inside any React-based application.

## Packages

This is a PNPM monorepo consisting of:

- `@renderscope/core-scan`: The main render instrumentation engine. Hooks into the React fiber lifecycle.
- `@renderscope/overlay-renderer`: Renders live flashing outlines around rerendered DOM nodes using a high-performance `<canvas>`.
- `@renderscope/devtools-ui`: Injects a floating interactive timeline toolbar mounted securely in a Shadow DOM.
- `@renderscope/framework-adapters`: Provides an easy `initRenderScope()` bootstrapper.
- `@renderscope/browser-extension`: A Chrome/Firefox extension to inject RenderScope into any live React site without code changes.
- `@renderscope/playground`: A Vite demo application full of intentionally unoptimized components to test the scanner.

## Getting Started (Playground)

To see RenderScope in action, run the playground demo:

```bash
pnpm install
cd packages/playground
pnpm run dev
```

Open your browser. You will see:
1. Flashing colored outlines highlighting exactly which components are rerendering and how intensely.
2. A DevTools toolbar in the bottom right corner showing a timeline of renders, including *why* they happened (e.g., Unstable Function created in render loop).

## Architecture

RenderScope uses a decoupled event-driven architecture. The `core-scan` package reads the `__REACT_DEVTOOLS_GLOBAL_HOOK__` on every fiber commit, analyzes old vs new props, detects unstable references, and emits a standard `RenderEvent`. The `overlay-renderer` and `devtools-ui` simply subscribe to these events, ensuring the core engine remains incredibly lightweight and host-agnostic.