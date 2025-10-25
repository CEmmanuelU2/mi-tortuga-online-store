export function Logo() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8"
      aria-label="Mi Tortuga Logo"
    >
      {/* Shell */}
      <path
        d="M25,50 C25,30 75,30 75,50 C75,70 25,70 25,50 Z"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="4"
      />
      {/* Head */}
      <path
        d="M70,35 C75,30 85,30 90,35 C95,40 95,50 90,55 C85,60 75,60 70,55"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="4"
      />
      {/* Legs */}
      <path
        d="M30,70 L20,80"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M70,70 L80,80"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="6"
        strokeLinecap="round"
      />
        <path
        d="M30,30 L20,20"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Shell Pattern */}
       <path
        d="M50,32 V68 M28,50 H72"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
