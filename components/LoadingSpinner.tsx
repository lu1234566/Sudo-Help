import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface LoadingSpinnerProps {
  message: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-fade-in" style={{ animationDuration: '0.3s' }}>
      <SparklesIcon className="w-16 h-16 text-indigo-400 animate-pulse" />
      <p className="mt-4 text-lg text-slate-200 font-semibold">{message}</p>
      <p className="mt-1 text-sm text-slate-400">O véu está sendo tecido...</p>
    </div>
  );
};