"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  wide?: boolean;
}

export default function InteractiveHoverButton({
  text = "Button",
  wide = false,
  className = "",
  ...props
}: InteractiveHoverButtonProps) {
  return (
    <button
      className={`interactive-hover-btn ${wide ? "wide" : ""} ${className}`}
      {...props}
    >
      <span className="btn-text-initial">{text}</span>
      <div className="btn-circle-bg"></div>
      <div className="btn-hover-content">
        <span className="btn-text-hover">{text}</span>
        <ArrowRight size={16} className="btn-arrow" />
      </div>
    </button>
  );
}
