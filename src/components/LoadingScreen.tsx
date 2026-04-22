import React from 'react';

interface LoadingScreenProps {
  progress: number;
}

export function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="relative w-64 h-[2px] bg-white/10 overflow-hidden rounded-full">
        <div 
          className="absolute inset-y-0 left-0 bg-white transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="mt-6 flex flex-col items-center">
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-medium">
          Loading Cinematic Experience
        </span>
        <span className="mt-2 text-white font-display text-4xl">
          {Math.round(progress)}%
        </span>
      </div>

      <div className="absolute bottom-12 text-white/20 text-[10px] tracking-[0.3em] uppercase">
        Please wait while we prepare the frames
      </div>
    </div>
  );
}
