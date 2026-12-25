"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

type Props = {
  /** Changing this value shows the toast again and restarts the timer. */
  id: number;
  message: string;
  duration?: number;
};

/** Top-right success toast. Auto-dismisses after `duration` ms and has a close button. */
export default function Toast({ id, message, duration = 4000 }: Props) {
  const [leavingId, setLeavingId] = useState(0);
  const [dismissedId, setDismissedId] = useState(0);
  const visible = id !== 0 && dismissedId !== id;
  const leaving = leavingId === id;

  useEffect(() => {
    if (id === 0) return;
    const t = setTimeout(() => setLeavingId(id), duration);
    return () => clearTimeout(t);
  }, [id, duration]);

  useEffect(() => {
    if (id === 0 || leavingId !== id) return;
    const t = setTimeout(() => setDismissedId(id), 220);
    return () => clearTimeout(t);
  }, [id, leavingId]);

  if (!visible) return null;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-3 top-3 z-[100] flex justify-end sm:inset-x-auto sm:right-5 sm:top-5">
      <div
        key={id}
        role="status"
        aria-live="polite"
        data-leaving={leaving}
        className="toast pointer-events-auto flex w-full max-w-sm items-center gap-3 border border-line bg-white py-3 pl-3.5 pr-2 text-ink shadow-[0_12px_32px_-8px_rgba(17,24,39,.3)]"
      >
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#16a34a] text-white">
          <Icon name="check" size={14} />
        </span>
        <p className="min-w-0 flex-1 text-sm font-semibold">{message}</p>
        <button
          type="button"
          onClick={() => setLeavingId(id)}
          aria-label="Dismiss notification"
          className="grid size-8 shrink-0 cursor-pointer place-items-center text-muted transition-colors hover:bg-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
        >
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
