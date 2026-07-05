"use client";

import React from "react";

interface iPhone15ProMockupProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  width?: number;
  height?: number;
}

export default function IPhone15ProMockup({
  src = "https://cdn.inspira-ui.com/images/inspira-ss-phone.png",
  width = 320, // Scaled down slightly from 433 to fit screen layouts comfortably
  height = 650, // Proportional height (approx 9:19.5 aspect ratio)
  className = "",
  ...props
}: iPhone15ProMockupProps) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        position: "relative",
      }}
      {...props}
    >
      {/* Outer Phone Bezel SVG Frame */}
      <svg
        viewBox="0 0 433 882"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        {/* Titanium outer body rim */}
        <rect
          x="3"
          y="3"
          width="427"
          height="876"
          rx="52"
          stroke="#3A3945"
          strokeWidth="6"
        />
        {/* Dark inner rim spacer */}
        <rect
          x="7.5"
          y="7.5"
          width="418"
          height="867"
          rx="47.5"
          stroke="#121118"
          strokeWidth="3"
        />
        {/* Screen boundary bezel */}
        <rect
          x="12"
          y="12"
          width="409"
          height="858"
          rx="43"
          stroke="#0b0a0f"
          strokeWidth="9"
        />
        {/* Front Dynamic Island Pill */}
        <rect x="156" y="26" width="121" height="30" rx="15" fill="#000000" />
        <circle cx="171" cy="41" r="5.5" fill="#0c0c16" />
        <circle cx="171" cy="41" r="2.5" fill="#141c30" />
      </svg>

      {/* Screen viewport container (clipped within inner borders) */}
      <div
        style={{
          position: "absolute",
          top: "1.9%",
          left: "3.9%",
          right: "3.9%",
          bottom: "1.9%",
          borderRadius: "38px",
          overflow: "hidden",
          background: "#000000",
          zIndex: 1,
        }}
      >
        {src && (
          <img
            src={src}
            alt="mockup screen display content"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
      </div>
    </div>
  );
}
