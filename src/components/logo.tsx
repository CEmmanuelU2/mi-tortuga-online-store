export function Logo() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8"
      aria-label="Mi Tortuga Logo"
    >
      {/* Head */}
      <path
        d="M20 50 C20 20, 80 20, 80 50 L 80 85 C 80 90, 75 95, 50 95 C 25 95, 20 90, 20 85 Z"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      
      {/* Eyes */}
      <circle cx="40" cy="55" r="5" fill="hsl(var(--card-foreground))" />
      <circle cx="60" cy="55" r="5" fill="hsl(var(--card-foreground))" />

      {/* Smile */}
      <path
        d="M35,75 Q50,85 65,75"
        fill="none"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
