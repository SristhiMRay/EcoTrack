import React from 'react';

export default function Logo() {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-svg"
    >
      {/* Outer circle background */}
      <circle cx="128" cy="128" r="120" fill="#d1fae5" opacity="0.2" />
      
      {/* Main shield shape with gradient */}
      <path
        d="M 128 24 L 200 70 L 200 140 C 200 190 128 230 128 230 C 128 230 56 190 56 140 L 56 70 Z"
        fill="url(#mainGradient)"
      />
      
      {/* Location pin marker circle */}
      <circle cx="128" cy="115" r="28" fill="#ffffff" />
      
      {/* Location pin top point */}
      <ellipse cx="128" cy="92" rx="12" ry="14" fill="#047857" />
      
      {/* Location pin bottom point */}
      <path
        d="M 128 145 L 108 165 Q 128 180 128 180 Q 148 165 168 145"
        fill="#047857"
      />
      
      {/* Inner marker circle */}
      <circle cx="128" cy="115" r="14" fill="#059669" />
      
      {/* Highlight on location pin */}
      <circle cx="122" cy="109" r="5" fill="#ffffff" opacity="0.4" />
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="mainGradient" x1="56" y1="24" x2="200" y2="230">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
    </svg>
  );
}
