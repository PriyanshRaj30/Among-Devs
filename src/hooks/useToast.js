import { useState, useRef, useCallback } from "react";

/**
 * Manages a transient toast notification.
 * Returns { toast, showToast } where toast is { msg, kind } | null.
 */
export function useToast() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((msg, kind = "grn") => {
    setToast({ msg, kind });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2500);
  }, []);

  return { toast, showToast };
}
