import React, { useState } from 'react';
import { exportAsPdf, exportAsDocx, exportAsCsv } from '../services/exportService';
import { DownloadIcon } from './icons/DownloadIcon';
import { PdfTheme } from '../types';
import { PdfIcon } from './icons/PdfIcon';
import { BookSkullIcon } from './icons/BookSkullIcon';
import { CompassIcon } from './icons/CompassIcon';
import { FeatherIcon } from './icons/FeatherIcon';

interface ExportControlsProps {
    bible: Record<string, any>; // Looser type to accommodate parsed data
}

type ExportFormat = 'pdf' | 'docx' | 'csv';
type ExportingState = { format: ExportFormat, theme?: PdfTheme } | null;

export const ExportControls: React.FC<ExportControlsProps> = ({ bible }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isPdfSubMenuOpen, setIsPdfSubMenuOpen] = useState(false);
    const [isExporting, setIsExporting] = useState<ExportingState>(null);

    const handleExport = async (format: ExportFormat, theme?: PdfTheme) => {
        setIsExporting({ format, theme });
        setIsMenuOpen(false);
        setIsPdfSubMenuOpen(false);
        try {
            switch (format) {
                case 'pdf':
                    await exportAsPdf(bible, theme);
                    break;
                case 'docx':
                    await exportAsDocx(bible);
                    break;
                case 'csv':
                    await exportAsCsv(bible);
                    break;
            }
        } catch (error) {
            console.error(`Failed to export as ${format}`, error);
            alert(`Falha ao exportar como ${format}. Verifique o console para mais detalhes.`);
        } finally {
            setIsExporting(null);
        }
    };
    
    const getButtonText = () => {
        if (!isExporting) return 'Exportar';
        if (isExporting.format === 'pdf' && isExporting.theme) {
            return `Gerando ${isExporting.theme}...`;
        }
        return `Gerando ${isExporting.format.toUpperCase()}...`;
    }

    return (
        <div 
            className="relative inline-block text-left"
            onMouseEnter={() => setIsMenuOpen(true)}
            onMouseLeave={() => { setIsMenuOpen(false); setIsPdfSubMenuOpen(false); }}
        >
            <div>
                <button
                    type="button"
                    className="inline-flex justify-center w-full rounded-md border border-slate-600 shadow-sm px-4 py-2 bg-slate-700/50 text-sm font-medium text-slate-300 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 transition-colors disabled:opacity-50"
                    disabled={!!isExporting}
                >
                    {isExporting ? (
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        <DownloadIcon className="w-5 h-5 mr-2" />
                    )}
                    {getButtonText()}
                </button>
            </div>

            <div
                className={`origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-slate-700 ring-1 ring-black ring-opacity-5 focus:outline-none z-10 transition-all duration-100 ease-out transform ${isMenuOpen && !isExporting ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            >
                <div className="py-1" role="none">
                    <div 
                        className="relative"
                        onMouseEnter={() => setIsPdfSubMenuOpen(true)}
                        onMouseLeave={() => setIsPdfSubMenuOpen(false)}
                    >
                         <a href="#" onClick={(e) => {e.preventDefault(); handleExport('pdf', PdfTheme.Standard)}} className="text-slate-200 group flex items-center justify-between px-4 py-2 text-sm hover:bg-slate-600" role="menuitem">
                           <span>Exportar como PDF</span>
                           <svg className="w-4 h-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" /></svg>
                        </a>
                        <div className={`origin-top-right absolute -right-2 top-0 mt-0 w-56 rounded-md shadow-lg bg-slate-600 ring-1 ring-black ring-opacity-5 focus:outline-none z-20 transition-all duration-100 ease-out transform ${isPdfSubMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                            <div className="py-1">
                                <a href="#" onClick={() => handleExport('pdf', PdfTheme.Standard)} className="text-slate-200 group flex items-center px-4 py-2 text-sm hover:bg-slate-500" role="menuitem"><PdfIcon className="w-4 h-4 mr-3 text-slate-400"/>Padrão</a>
                                <a href="#" onClick={() => handleExport('pdf', PdfTheme.Grimoire)} className="text-slate-200 group flex items-center px-4 py-2 text-sm hover:bg-slate-500" role="menuitem"><BookSkullIcon className="w-4 h-4 mr-3 text-fuchsia-400"/>Grimório</a>
                                <a href="#" onClick={() => handleExport('pdf', PdfTheme.Atlas)} className="text-slate-200 group flex items-center px-4 py-2 text-sm hover:bg-slate-500" role="menuitem"><CompassIcon className="w-4 h-4 mr-3 text-amber-400"/>Atlas</a>
                                <a href="#" onClick={() => handleExport('pdf', PdfTheme.FieldJournal)} className="text-slate-200 group flex items-center px-4 py-2 text-sm hover:bg-slate-500" role="menuitem"><FeatherIcon className="w-4 h-4 mr-3 text-lime-400"/>Diário de Campo</a>
                            </div>
                        </div>
                    </div>
                    <a href="#" onClick={() => handleExport('docx')} className="text-slate-200 block px-4 py-2 text-sm hover:bg-slate-600" role="menuitem">Exportar como DOCX</a>
                    <a href="#" onClick={() => handleExport('csv')} className="text-slate-200 block px-4 py-2 text-sm hover:bg-slate-600" role="menuitem">Exportar como CSV (Excel)</a>
                </div>
            </div>
        </div>
    );
};