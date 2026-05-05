"use client";

import { useState } from "react";

export function InteractivityTest() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount((n) => n + 1)}>
      Click me to test interactivity (clicked {count} times)
    </button>
  );
}
