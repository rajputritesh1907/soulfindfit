export function Logo({ className = '', heightClass = 'h-12 sm:h-14' }) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/soulfindfit-logo.png"
        alt="soulfindfit"
        className={`${heightClass} w-auto object-contain mix-blend-multiply`}
      />
    </span>
  );
}
