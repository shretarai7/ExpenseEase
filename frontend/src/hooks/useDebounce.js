import { useEffect, useState } from "react";

// Returns `value` only after the user stops changing it for `delay` ms.
// Used so the search box does not call the API on every key press.
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
