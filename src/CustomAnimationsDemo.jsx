// CustomAnimationsDemo.jsx
import { ViewTransition, startTransition, useState } from 'react';

export default function CustomAnimationsDemo() {
  const [visible, setVisible] = useState(false);

  function toggle() {
    startTransition(() => {
      setVisible(prev => !prev);
    });
  }

  return (
    <div className="custom-animations-demo">
      <button onClick={toggle}>
        {visible ? 'Hide slow-fade card' : 'Show slow-fade card'}
      </button>

      {visible && (
        <ViewTransition default="vt-slow-fade">
          <div className="slow-card">
            <h2>Slow Fade Card</h2>
            <p>Uses a slower fade-in/fade-out animation.</p>
          </div>
        </ViewTransition>
      )}
    </div>
  );
}
