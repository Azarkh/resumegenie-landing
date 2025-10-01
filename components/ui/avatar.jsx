export function Avatar({ src, alt = "", name = "" }) {
  return (
    <div className="flex items-center gap-3">
      <img src={src} alt={alt || name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white/70" />
      {name && <span className="text-sm font-medium text-slate-700">{name}</span>}
    </div>
  );
}

