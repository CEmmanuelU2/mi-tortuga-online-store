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
        d="M15 95 C 10 80, 10 60, 20 45 A 40 40, 0, 0, 1, 80 45 C 90 60, 90 80, 85 95 Z"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      
      {/* Head */}
      <circle 
        cx="50" 
        cy="40" 
        r="25" 
        fill="hsl(var(--primary))" 
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
      />
      <path 
        d="M25 40 A 25 25, 0, 0, 0, 75 40"
        fill="none"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
      />

      {/* Eyes */}
      <circle cx="40" cy="40" r="4" fill="hsl(var(--card-foreground))" />
      <circle cx="60" cy="40" r="4" fill="hsl(var(--card-foreground))" />

      {/* Smile */}
      <path
        d="M42,52 Q50,58 58,52"
        fill="none"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
        strokeLinecap="round"
      />

       {/* Waving Hand */}
       <path 
        d="M78 55 C 82 50, 88 52, 88 58 C 88 64, 82 66, 78 61 Z"
        fill="hsl(var(--primary))"
        stroke="hsl(var(--card-foreground))"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
