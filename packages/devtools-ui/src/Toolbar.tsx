import React, { useState, useEffect } from 'react';
import { onRender, RenderEvent, getOptions, setOptions } from '@renderscope/core-scan';

export const Toolbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [events, setEvents] = useState<RenderEvent[]>([]);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    // We get initial options in mount safely
    try {
      setEnabled(getOptions().enabled);
    } catch(e) {}

    const unsubscribe = onRender((event) => {
      setEvents((prev) => [event, ...prev].slice(0, 50)); // Keep last 50
    });
    return () => unsubscribe();
  }, []);

  const toggleEnabled = () => {
    const next = !enabled;
    setEnabled(next);
    setOptions({ enabled: next });
  };

  return (
    <div className="rs-container">
      <div className={`rs-inspector ${isOpen ? 'open' : ''}`}>
        <h3 className="rs-title">RenderScope Timeline</h3>
        {events.length === 0 ? (
          <div style={{ opacity: 0.5, fontSize: '13px' }}>No rerenders detected yet...</div>
        ) : (
          events.map((ev, i) => (
            <div key={i} className="rs-event">
              <span className="rs-component">{ev.componentName}</span>
              <span style={{ marginLeft: 8, opacity: 0.7 }}>{ev.renderTimeMs.toFixed(1)}ms</span>
              {ev.reasons.length > 0 && (
                <div style={{ marginTop: 4 }}>
                  {ev.reasons.map((r, j) => <div key={j} className="rs-reason">→ {r}</div>)}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="rs-toolbar">
        <div style={{ fontWeight: 'bold' }}>RenderScope</div>
        <button 
          className={`rs-btn ${enabled ? 'active' : ''}`}
          onClick={toggleEnabled}
        >
          {enabled ? 'ON' : 'OFF'}
        </button>
        <button 
          className={`rs-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          Inspector
        </button>
      </div>
    </div>
  );
};
