import React from "react";

export default function LinkedPostsIcon({ size = 48, className = "" }) {
  const hexBlue = "#1877F2";
  const strokeWhite = "#FFFFFF";
  const barExtendRatio = 0.18;

  const circleRadius = size * 0.42;
  const circleCenter = size / 2;
  const barExtend = size * barExtendRatio;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label="Linked Posts logo"
    >
      <circle
        cx={circleCenter}
        cy={circleCenter}
        r={circleRadius}
        fill={hexBlue}
      />
      <g transform={`translate(${size * 0.38}, ${size * 0.25})`}>
        <rect
          x="0"
          y="0"
          width={size * 0.14}
          height={size * 0.55}
          rx={size * 0.02}
          fill={strokeWhite}
        />
        <rect
          x="0"
          y={size * 0.48}
          width={size * 0.36 + barExtend}
          height={size * 0.13}
          rx={size * 0.02}
          fill={strokeWhite}
        />
      </g>
    </svg>
  );
}
