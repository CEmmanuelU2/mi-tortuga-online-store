export function Logo() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8"
      aria-label="Mi Tortuga Logo"
    >
      <path
        d="M50 10 C 27.9 10, 10 27.9, 10 50 C 10 72.1, 27.9 90, 50 90 C 72.1 90, 90 72.1, 90 50 C 90 27.9, 72.1 10, 50 10 Z"
        fill="hsl(var(--primary))"
      />
      <path
        d="M35 35 L 65 65 M 65 35 L 35 65 M 50 20 V 80 M 20 50 H 80"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
