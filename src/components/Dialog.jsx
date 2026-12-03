import { useEffect, useRef } from 'react';

// Native <dialog>: traps focus, closes on Escape and returns focus to the opener.
export default function Dialog({ label, className = '', onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      if (dialog.open) dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);
  return (
    <dialog ref={ref} className={className} aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="dialog-body">{children}</div>
    </dialog>
  );
}
