# React 19.2 - ViewTransition custom animations demo

Implements the **7.6 Customizing animations** example from the React View Transition docs, showing how to slow down a fade transition for a specific view.

## Features

- Toggle a card in and out of the DOM while preserving layout stability by wrapping it in `ViewTransition` with a named class.
- Drive visibility changes inside `startTransition` so the view transition API can animate DOM updates without blocking input.
- Customize the animation timing for a specific view transition target using the `::view-transition-*` pseudo-elements.

### Core interaction

```jsx
// src/CustomAnimationsDemo.jsx
import { ViewTransition, startTransition, useState } from 'react';

const [visible, setVisible] = useState(false);

function toggle() {
  startTransition(() => {
    setVisible(prev => !prev);
  });
}

return (
  <>
    <button onClick={toggle}>Show slow-fade card</button>
    {visible && (
      <ViewTransition default="vt-slow-fade">
        <div className="slow-card">…</div>
      </ViewTransition>
    )}
  </>
);
```

The `default="vt-slow-fade"` class is applied to both the old and new view transition elements so we can style them in CSS.

### Custom animation timing

```css
/* src/index.css */
::view-transition-old(.vt-slow-fade),
::view-transition-new(.vt-slow-fade) {
  animation-duration: 500ms;
}
```

Those selectors target the old and new snapshots created by the View Transition API, letting you lengthen (or otherwise customize) the animation for that transition only.

## Running locally

```bash
npm install
npm run dev
```

Then open the Vite dev server URL shown in your terminal (defaults to http://localhost:5173).

> To try an actual React canary build, edit `package.json` and replace the `react` and
> `react-dom` versions with the canary tags you want from npm.
