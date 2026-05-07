import React, { useState, useEffect } from 'react';

// Unoptimized component that will rerender every time parent renders
const SlowComponent = ({ style, onClick }: any) => {
  // Simulate slow render
  const start = performance.now();
  while (performance.now() - start < 10) {
    // block for 10ms
  }
  
  return (
    <div style={{ ...style, padding: 20, background: '#334155', borderRadius: 8, marginTop: 10 }}>
      <h4>Slow Component</h4>
      <button onClick={onClick} style={{ padding: '8px 16px', cursor: 'pointer', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4 }}>
        Click Me
      </button>
    </div>
  );
};

export default function App() {
  const [count, setCount] = useState(0);

  // Intentional anti-pattern: Object created in render loop
  const unstableStyle = {
    border: '2px solid #ef4444'
  };

  // Intentional anti-pattern: Function created in render loop
  const unstableOnClick = () => {
    console.log('Clicked slow component', count);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>RenderScope Playground</h1>
      <p>This app has intentional performance issues. The counter below updates every 2s, causing the parent to rerender.</p>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(c => c + 1)} style={{ padding: '8px 16px', cursor: 'pointer', marginBottom: '20px', background: '#10b981', color: 'white', border: 'none', borderRadius: 4 }}>
        Increment Manually
      </button>

      <SlowComponent 
        style={unstableStyle} 
        onClick={unstableOnClick} 
      />
      
      <div style={{ marginTop: '2rem', padding: '1rem', background: '#0f172a', borderRadius: 8 }}>
        <h3>What you should see:</h3>
        <ul style={{ lineHeight: 1.5 }}>
          <li>RenderScope DevTools UI in the bottom right corner.</li>
          <li>Flashing green/orange/red outlines around both the App and the SlowComponent.</li>
          <li>The DevTools inspector should show "Object Prop Changed: \`style\`" and "Unstable Function Prop: \`onClick\`".</li>
        </ul>
      </div>
    </div>
  );
}
