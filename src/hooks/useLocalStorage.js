// Custom localStorage hook
import { useState } from 'react';
export function useLocalStorage(key, initialValue) {
  // ...implementation...
  const [value, setValue] = useState(initialValue);
  return [value, setValue];
}

