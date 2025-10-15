interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export default function Logo({ className = "h-8", variant = 'light' }: LogoProps) {
  const textColor = variant === 'light' ? '#FFFFFF' : '#000000';

  return (
    <svg
      viewBox="0 0 280 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <text
        x="10"
        y="42"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="38"
        fontWeight="900"
        fill={textColor}
        letterSpacing="-0.02em"
      >
        STRATEGY
      </text>
      <text
        x="10"
        y="42"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="38"
        fontWeight="900"
        fill="none"
        stroke={textColor}
        strokeWidth="1.5"
        letterSpacing="-0.02em"
      >
        STRATEGY
      </text>
      <g transform="translate(218, 0)">
        <rect x="0" y="8" width="52" height="38" fill={textColor} rx="2"/>
        <text
          x="26"
          y="36"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="24"
          fontWeight="900"
          fill={variant === 'light' ? '#000000' : '#FFFFFF'}
          textAnchor="middle"
          letterSpacing="-0.02em"
        >
          GS
        </text>
      </g>
    </svg>
  );
}
