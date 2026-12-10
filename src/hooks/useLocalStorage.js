import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = (nextValue) => {
    setValue((currentValue) => {
      const resolvedValue = typeof nextValue === 'function' ? nextValue(currentValue) : nextValue;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolvedValue));
      } catch {
        // The in-memory board still works when storage is unavailable.
      }
      return resolvedValue;
    });
  };

  return [value, updateValue];
}
