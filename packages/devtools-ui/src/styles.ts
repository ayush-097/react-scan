export const styles = `
  :host {
    all: initial;
  }
  .rs-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 2147483647;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .rs-toolbar {
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    gap: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    color: white;
    align-items: center;
  }
  .rs-btn {
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s;
  }
  .rs-btn:hover {
    background: rgba(255, 255, 255, 0.2);
  }
  .rs-btn.active {
    background: #3b82f6;
  }
  .rs-inspector {
    position: absolute;
    bottom: 100%;
    right: 0;
    margin-bottom: 16px;
    width: 350px;
    max-height: 500px;
    overflow-y: auto;
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 16px;
    color: white;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    display: none;
  }
  .rs-inspector.open {
    display: block;
  }
  .rs-title {
    font-size: 16px;
    font-weight: bold;
    margin: 0 0 12px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 8px;
  }
  .rs-event {
    font-size: 13px;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  .rs-component {
    font-weight: bold;
    color: #60a5fa;
  }
  .rs-reason {
    color: #fb923c;
    font-family: monospace;
    font-size: 12px;
    word-break: break-all;
  }
  /* Scrollbar */
  .rs-inspector::-webkit-scrollbar {
    width: 6px;
  }
  .rs-inspector::-webkit-scrollbar-track {
    background: transparent;
  }
  .rs-inspector::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
`;
