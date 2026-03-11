interface MilestoneIconProps {
  x: number;
  y: number;
  icon: string;
  color: string;
}

const iconPaths: Record<string, JSX.Element> = {
  seat: (
    <g transform="translate(-12,-12) scale(1)">
      <rect x="6" y="4" width="12" height="16" rx="3" fill="currentColor" opacity="0.8" />
      <rect x="4" y="16" width="16" height="6" rx="2" fill="currentColor" />
    </g>
  ),
  steering: (
    <g transform="translate(-12,-12) scale(1)">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <line x1="12" y1="15" x2="12" y2="22" stroke="currentColor" strokeWidth="2" />
      <line x1="5" y1="10" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="19" y1="10" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
    </g>
  ),
  key: (
    <g transform="translate(-12,-12) scale(1)">
      <circle cx="9" cy="9" r="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <line x1="13" y1="13" x2="20" y2="20" stroke="currentColor" strokeWidth="2.5" />
      <line x1="17" y1="20" x2="20" y2="17" stroke="currentColor" strokeWidth="2" />
    </g>
  ),
  wheel: (
    <g transform="translate(-12,-12) scale(1)">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </g>
  ),
  road: (
    <g transform="translate(-12,-12) scale(1)">
      <path d="M4 22 L10 2 L14 2 L20 22" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <line x1="11" y1="8" x2="12" y2="14" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2" />
    </g>
  ),
  flag: (
    <g transform="translate(-12,-12) scale(1)">
      <line x1="6" y1="4" x2="6" y2="22" stroke="currentColor" strokeWidth="2.5" />
      <path d="M6 4 L20 8 L6 14 Z" fill="currentColor" />
    </g>
  ),
};

const MilestoneIcon = ({ x, y, icon, color }: MilestoneIconProps) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Outer glow */}
    <circle cx="0" cy="0" r="28" fill={color} opacity="0.15">
      <animate attributeName="r" values="26;32;26" dur="3s" repeatCount="indefinite" />
    </circle>
    {/* Background circle */}
    <circle cx="0" cy="0" r="24" fill={color} />
    <circle cx="0" cy="0" r="21" fill={color} stroke="hsl(0 0% 100%)" strokeWidth="2" opacity="0.9" />
    {/* Icon */}
    <g color="hsl(0 0% 100%)">
      {iconPaths[icon] || iconPaths.flag}
    </g>
  </g>
);

export default MilestoneIcon;
