import React from 'react';

export default function Loader({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <div className="flex items-center justify-center p-4">
      <div className={`animate-spin rounded-full border-2 border-indigo-500 border-t-transparent ${className}`}></div>
    </div>
  );
}
