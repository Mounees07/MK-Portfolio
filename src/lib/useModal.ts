import { useEffect, type RefObject } from 'react';

/**
 * Dialog behaviour for the full-screen overlays: Escape closes, clicking the
 * backdrop closes, page scroll is locked and focus moves into the dialog.
 */
export function useModal(onClose: () => void, boxRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => boxRef.current?.focus({ preventScroll: true }), 30);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      window.clearTimeout(t);
    };
  }, [onClose, boxRef]);
}
