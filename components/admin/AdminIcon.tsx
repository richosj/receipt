export function AdminIcon({ name, className = "text-[20px]" }: { name: string; className?: string }) {
  return <i className={`${name} leading-none ${className}`} aria-hidden />;
}
