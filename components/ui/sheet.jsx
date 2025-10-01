import { useState } from "react";

export function Sheet({ trigger, children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div onClick={() => setOpen(true)} aria-haspopup="dialog" role="button" className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-lg" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85%] glass p-6 shadow-xl">
            <button aria-label="Close menu" className="absolute right-4 top-4 text-slate-600 hover:text-teal-600" onClick={() => setOpen(false)}>
              ✕
            </button>
            <div className="mt-8 space-y-4">{children({ close: () => setOpen(false) })}</div>
          </div>
        </div>
      )}
    </>
  );
}

