import { useRef, type Touch, type TouchEvent } from 'react';

// Only handle deliberate horizontal swipes. Leave vertical scrolling and zoom to the browser.
export function useSwipe(move: (step: number) => void) {
  const start = useRef<Touch | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onPointerCancel() {
      // The browser took over for vertical scrolling or pinch zoom.
      start.current = null;
    },
    onTouchEnd(event: TouchEvent) {
      const first = start.current;
      start.current = null;
      if (!first) return;
      const last = event.changedTouches[0];
      const dx = first.clientX - last.clientX;
      const dy = first.clientY - last.clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
        if (event.cancelable) event.preventDefault();
        move(dx > 0 ? 1 : -1);
      }
    },
  };
}
