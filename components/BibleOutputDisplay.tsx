import React, { useEffect, useState } from 'react';
import { ParsedRow, ConsistencyAlert } from '../types';
import { ExportControls } from './ExportControls';
import { ShareIcon } from './icons/ShareIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';

interface BibleOutputDisplayProps {
  bible: Record<string, ParsedRow[]>;
  onUpdateSection: (sectionTitle: string, newContent: ParsedRow[]) => void;
  consistencyAlerts: ConsistencyAlert[];
  showGenerationEffect: boolean;
}

const GenerationEffect: React.FC = () => (
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-10">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute w-1 h-1 bg-indigo-300 rounded-full animate-sparkle"
        style={{
          top: '0%',
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 1.5}s`,
          animationDuration: `${1 + Math.random()}s`,
        }}
      />
    ))}
    <style jsx>{`
      @keyframes sparkle {
        0% {
          transform: translateY(0) scale(0);
          opacity: 1;
        }
        50% {
          opacity: 1;
        }
        100% {
          transform: translateY(100px) scale(1.5);
          opacity: 0;
        }
      }
      .animate-sparkle {
        animation-name: sparkle;
        animation-timing-function: ease-out;
        animation-fill-mode: forwards;
      }
    `}</style>
  </div>
);


export const BibleOutputDisplay: React.FC<BibleOutputDisplayProps> = ({ bible, onUpdateSection, consistencyAlerts, showGenerationEffect }) => {
  const hasContent = Object.keys(bible).length > 0;

  return (
    <div className="relative">
      {showGenerationEffect && <GenerationEffect />}
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-[var(--border-color)]">
        <h2 className="text-xl font-semibold text-[var(--text-color)]">Tomo do Mundo</h2>
        {hasContent && (
            <div className="hidden lg:flex items-center gap-2">
                <ExportControls bible={bible} />
            </div>
        )}
      </div>
      <div className="space-y-6">
        {!hasContent ? (
          <div className="text-center py-16 text-[var(--text-secondary-color)]">
            <p className="text-lg">O pergaminho aguarda.</p>
            <p className="text-sm">Dê o primeiro sopro de criação.</p>
          </div>
        ) : (
          Object.entries(bible).map(([title, content]) => {
            const alert = consistencyAlerts.find(a => a.sectionTitle === title);
            return (
              <div key={title}>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-lg text-[var(--highlight-color)] text-glow">{title}</h3>
                  {alert && (
                    <div className="group relative">
                      <AlertTriangleIcon className="w-5 h-5 text-amber-400" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-2 bg-slate-900 border border-amber-500 rounded-md text-xs text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        <strong>Alerta de Inconsistência:</strong> {alert.description}
                      </div>
                    </div>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-[var(--text-color)]">
                    <thead className="text-xs text-[var(--text-secondary-color)] uppercase bg-[var(--surface-color)]">
                      <tr>
                        <th scope="col" className="px-4 py-2 w-1/4">Campo</th>
                        <th scope="col" className="px-4 py-2 w-3/4">Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.isArray(content) && content.map((row, index) => (
                        <tr key={index} className="border-b border-[var(--border-color)]">
                          <td className="px-4 py-2 font-medium">{row.Campo}</td>
                          <td className="px-4 py-2 whitespace-pre-wrap">{row.Descrição}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  );
};