'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';

/**
 * Reusable two-step inline delete confirmation button for admin editors.
 * Matches the existing Confirm / Cancel pattern in AdminDashboardClient and AdminFormUI.
 */
export default function ConfirmDeleteButton({
  onConfirm,
  label = '',
  confirmLabel = 'Confirm',
  busyLabel = 'Deleting...',
  cancelLabel = 'Cancel',
  title = 'Delete',
  ariaLabel,
  showIcon = true,
  iconClassName = 'w-4 h-4',
  className = 'p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer',
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await onConfirm?.();
            } finally {
              setBusy(false);
              setConfirming(false);
            }
          }}
          className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          {busy ? busyLabel : confirmLabel}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => setConfirming(false)}
          className="px-2.5 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs hover:bg-white/15 cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          {cancelLabel}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className={className}
      title={title}
      aria-label={ariaLabel || title}
    >
      {showIcon && <Trash2 className={iconClassName} />}
      {label ? <span>{label}</span> : null}
    </button>
  );
}
