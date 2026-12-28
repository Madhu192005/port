import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function requestClose() {
    if (closing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
    closeTimer.current = setTimeout(onClose, 180);
  }
  useEffect(() => {
    const d = ref.current,
      opener = document.activeElement as HTMLElement;
    const origin = window.scrollY;
    d?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.body.style.overflow = old;
      d?.close();
      opener?.focus({ preventScroll: true });
      if (window.scrollY !== origin)
        window.scrollTo({ top: origin, behavior: "instant" });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
    >
      <div className={"modal-inner" + (closing ? " modal-closing" : "")}>
        <button
          className="iconbtn close"
          onClick={requestClose}
          aria-label="Close dialog"
          autoFocus
        >
          <X size={18} />
        </button>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return (
    <div className="label">
      <span />
      {children}
    </div>
  );
}
export function External({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
