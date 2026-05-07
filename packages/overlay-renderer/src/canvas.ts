export interface HighlightRect {
  x: number;
  y: number;
  width: number;
  height: number;
  renderCount: number;
  timestamp: number;
  componentName: string;
}

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
const highlights = new Map<HTMLElement, HighlightRect>();
const FADE_DURATION = 500;
let isLooping = false;

const setupCanvas = () => {
  if (typeof window === 'undefined') return;
  if (canvas) return;
  
  canvas = document.createElement('canvas');
  canvas.id = 'renderscope-overlay';
  Object.assign(canvas.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '2147483647',
  });
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');

  const resize = () => {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();
};

const getIntensityColor = (count: number, alpha: number) => {
  if (count > 10) return `rgba(255, 0, 0, ${alpha})`; // Red for highly rendered
  if (count > 5) return `rgba(255, 165, 0, ${alpha})`; // Orange
  return `rgba(0, 255, 0, ${alpha})`; // Green for ok
};

const renderLoop = () => {
  if (!ctx || !canvas) {
    isLooping = false;
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const now = Date.now();
  let hasActive = false;

  highlights.forEach((highlight, element) => {
    const age = now - highlight.timestamp;
    if (age > FADE_DURATION) {
      highlights.delete(element);
      return;
    }

    hasActive = true;
    
    if (element.isConnected) {
        const rect = element.getBoundingClientRect();
        highlight.x = rect.x;
        highlight.y = rect.y;
        highlight.width = rect.width;
        highlight.height = rect.height;
    }

    const alpha = 1 - (age / FADE_DURATION);
    const color = getIntensityColor(highlight.renderCount, alpha);

    ctx!.strokeStyle = color;
    ctx!.lineWidth = 2;
    ctx!.strokeRect(highlight.x, highlight.y, highlight.width, highlight.height);
    
    ctx!.fillStyle = color.replace(/[\d.]+\)$/g, `${alpha * 0.1})`);
    ctx!.fillRect(highlight.x, highlight.y, highlight.width, highlight.height);

    // Optional: Draw label
    ctx!.fillStyle = color;
    ctx!.font = '10px monospace';
    ctx!.fillText(`${highlight.componentName} (${highlight.renderCount})`, highlight.x, highlight.y > 10 ? highlight.y - 2 : highlight.y + 10);
  });

  if (hasActive) {
      requestAnimationFrame(renderLoop);
  } else {
      isLooping = false;
      // Final clear just in case
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
};

export const addHighlight = (element: HTMLElement, componentName: string, renderCount: number) => {
  if (!canvas) setupCanvas();
  const rect = element.getBoundingClientRect();
  
  if (rect.width === 0 || rect.height === 0) return;

  highlights.set(element, {
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
    renderCount,
    timestamp: Date.now(),
    componentName
  });

  if (!isLooping) {
    isLooping = true;
    requestAnimationFrame(renderLoop);
  }
};
