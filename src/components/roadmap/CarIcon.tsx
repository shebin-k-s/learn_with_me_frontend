const CarIcon = () => (
  <g>
    {/* Shadow */}
    <ellipse cx="0" cy="2" rx="22" ry="12" fill="hsl(0 0% 0%)" opacity="0.3" />

    {/* Car body */}
    <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#f59e0b" />
    
    {/* Roof */}
    <rect x="-10" y="-9" width="18" height="18" rx="4" fill="#d97706" />
    
    {/* Windshield */}
    <rect x="6" y="-7" width="10" height="14" rx="3" fill="hsl(200 80% 75%)" opacity="0.9" />
    
    {/* Rear window */}
    <rect x="-16" y="-6" width="7" height="12" rx="2" fill="hsl(200 80% 65%)" opacity="0.6" />

    {/* Wheels */}
    <ellipse cx="-12" cy="-13" rx="5" ry="3" fill="hsl(0 0% 8%)" />
    <ellipse cx="-12" cy="13" rx="5" ry="3" fill="hsl(0 0% 8%)" />
    <ellipse cx="12" cy="-13" rx="5" ry="3" fill="hsl(0 0% 8%)" />
    <ellipse cx="12" cy="13" rx="5" ry="3" fill="hsl(0 0% 8%)" />

    {/* Wheel rims */}
    <ellipse cx="-12" cy="-13" rx="2.5" ry="1.5" fill="hsl(0 0% 25%)" />
    <ellipse cx="-12" cy="13" rx="2.5" ry="1.5" fill="hsl(0 0% 25%)" />
    <ellipse cx="12" cy="-13" rx="2.5" ry="1.5" fill="hsl(0 0% 25%)" />
    <ellipse cx="12" cy="13" rx="2.5" ry="1.5" fill="hsl(0 0% 25%)" />

    {/* Headlights */}
    <circle cx="19" cy="-6" r="3" fill="#fde68a" />
    <circle cx="19" cy="6" r="3" fill="#fde68a" />
    <circle cx="19" cy="-6" r="6" fill="#fde68a" opacity="0.15" />
    <circle cx="19" cy="6" r="6" fill="#fde68a" opacity="0.15" />

    {/* Tail lights */}
    <circle cx="-19" cy="-6" r="2.5" fill="#ef4444" />
    <circle cx="-19" cy="6" r="2.5" fill="#ef4444" />
  </g>
);

export default CarIcon;
