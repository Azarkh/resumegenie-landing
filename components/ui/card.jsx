export function Card({ className = "", children }) {
  return <div className={`glass-card rounded-2xl p-6 md:p-8 ${className}`}>{children}</div>;
}

