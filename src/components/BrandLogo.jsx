import React from 'react';

export default function BrandLogo({ size = 36, className = '' }) {
  return (
    <img
      src="/icon.svg"
      alt="PocketNook logo"
      width={size}
      height={size}
      className={`block shrink-0 rounded-[24%] select-none ${className}`}
    />
  );
}
