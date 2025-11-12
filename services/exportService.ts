import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Packer, Paragraph, Table, TableCell, TableRow, HeadingLevel, WidthType, BorderStyle, PageBreak, AlignmentType, TextRun } from 'docx';
import { ParsedRow, PdfTheme, GeneratedStory } from '../types';
import { PDF_ASSETS } from './pdfAssets';

const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

const escapeCsvCell = (cell: string): string => {
    if (cell.includes('"') || cell.includes(',') || cell.includes('\n')) return `"${cell.replace(/"/g, '""')}"`;
    return cell;
};

const drawPageTheme = (doc: jsPDF, theme: PdfTheme, pageNumber: number, totalPages: number) => {
    const pageW = doc.internal.pageSize.getWidth(), pageH = doc.internal.pageSize.getHeight();
    const assets = (PDF_ASSETS || {}) as Record<string, string>;
    switch (theme) {
        case PdfTheme.Grimoire: if (assets.grimoireBg) doc.addImage(assets.grimoireBg, 'JPEG', 0, 0, pageW, pageH); if (assets.transparentBorder) doc.addImage(assets.transparentBorder, 'PNG', 0, 0, pageW, pageH); break;
        case PdfTheme.Atlas: if (assets.atlasBg) doc.addImage(assets.atlasBg, 'JPEG', 0, 0, pageW, pageH); if (assets.transparentBorder) doc.addImage(assets.transparentBorder, 'PNG', 0, 0, pageW, pageH); if (assets.compass) doc.addImage(assets.compass, 'PNG', pageW - 30, 10, 20, 20); break;
        case PdfTheme.FieldJournal: if (assets.journalBg) doc.addImage(assets.journalBg, 'JPEG', 0, 0, pageW, pageH); break;
    }
    doc.setFontSize(8).setFont('helvetica', 'italic').setTextColor(150).text(`${pageNumber} / ${totalPages}`, pageW / 2, pageH - 10, { align: 'center' });
};

const addRitualPagePdf = (doc: jsPDF, theme: PdfTheme) => {
    doc.addPage();
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const pageCount = doc.getNumberOfPages();
    drawPageTheme(doc, theme, pageCount, pageCount);

    let textColor = '#111827';
    let font = 'times';

    switch(theme) {
        case PdfTheme.Grimoire: textColor = '#fecaca'; font = 'times'; break;
        case PdfTheme.Atlas: textColor = '#431407'; font = 'times'; break;
        case PdfTheme.FieldJournal: textColor = '#3f3f46'; font = 'helvetica'; break;
        default: textColor = '#111827'; font = 'helvetica';
    }

    const text = "O mito foi forjado.\nAgora, ele vive em palavras.";
    doc.setFont(font, 'italic').setFontSize(16).setTextColor(textColor);
    doc.text(text, pageW / 2, pageH / 2, { align: 'center' });
};

export const exportAsPdf = async (bible: Record<string, ParsedRow[]>, theme: PdfTheme = PdfTheme.Standard): Promise<void> => {
    const doc = new jsPDF();
    const totalPages = doc.getNumberOfPages();
    const drawThemedContentForPage = (hookData: any) => drawPageTheme(doc, theme, hookData.pageNumber, totalPages);
    let firstSection = true;

    for (const [key, parsedData] of Object.entries(bible)) {
        if (!firstSection) doc.addPage();
        firstSection = false;
        if (theme !== PdfTheme.Standard) drawPageTheme(doc, theme, doc.getNumberOfPages(), totalPages);
        
        let titleFont = 'helvetica', titleStyle = 'bold', titleSize = 16, titleColor = '#000000';
        let tableTheme: 'grid' | 'striped' = 'grid', headStyles: any = { fillColor: [79, 70, 229] };
        let bodyFont = 'helvetica', bodyStyle = 'normal', bodyTextColor = '#111827';
        
        switch (theme) {
            case PdfTheme.Grimoire: 
                titleFont = 'times'; titleColor = '#fef2f2'; titleSize = 22; 
                headStyles = { fillColor: [136, 19, 55], textColor: '#fef2f2', font: 'times', fontStyle: 'bold' }; 
                bodyFont = 'times'; bodyTextColor = '#fecaca'; 
                break;
            case PdfTheme.Atlas: 
                titleFont = 'times'; titleColor = '#431407'; 
                headStyles = { fillColor: [146, 64, 14], textColor: '#fffbeb', font: 'times', fontStyle: 'bold' }; 
                bodyTextColor = '#431407'; 
                break;
            case PdfTheme.FieldJournal: 
                titleFont = 'helvetica'; titleSize = 24; titleColor = '#3f3f46'; 
                tableTheme = 'striped'; 
                headStyles = { fillColor: false, textColor: '#3f3f46', font: 'helvetica', fontStyle: 'bold', fontSize: 14 }; 
                bodyFont = 'helvetica'; bodyTextColor = '#3f3f46'; 
                break;
        }
        
        doc.setFont(titleFont, titleStyle).setFontSize(titleSize).setTextColor(titleColor).text(key, 14, 22);
        doc.setFont(bodyFont, bodyStyle).setTextColor(bodyTextColor);
        
        if (parsedData.length > 0 && parsedData[0].Campo !== 'Conteúdo') {
            autoTable(doc, { 
                startY: 30, 
                head: [['Campo', 'Descrição']], 
                body: parsedData.map(row => [row.Campo, row.Descrição]), 
                theme: tableTheme, 
                headStyles: headStyles, 
                styles: { cellPadding: 2, fontSize: 10, font: bodyFont, textColor: bodyTextColor }, 
                didDrawPage: theme !== PdfTheme.Standard ? drawThemedContentForPage : undefined 
            });
        } else {
            const textToRender = parsedData.length > 0 ? parsedData[0].Descrição : '';
            doc.text(doc.splitTextToSize(textToRender, 180), 14, 32);
        }
    }
    
    addRitualPagePdf(doc, theme);

    if (theme !== PdfTheme.Standard) {
        const pageCount = doc.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) { doc.setPage(i); drawPageTheme(doc, theme, i, pageCount); }
    }
    
    doc.save(`story_bible_${theme.toLowerCase()}.pdf`);
};

export const exportStoryAsPdf = async (story: GeneratedStory, theme: PdfTheme = PdfTheme.Standard): Promise<void> => {
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    let yPos = 22;
    const margin = 14;

    const addText = (text: string, font: string, style: string, size: number, color: string, options?: any) => {
        const textLines = doc.splitTextToSize(text, pageW - margin * 2);
        const textHeight = doc.getTextDimensions(textLines).h;
        if (yPos + textHeight > doc.internal.pageSize.getHeight() - 20) { doc.addPage(); yPos = 22; }
        doc.setFont(font, style).setFontSize(size).setTextColor(color).text(textLines, options?.align === 'center' ? pageW / 2 : margin, yPos, options);
        yPos += textHeight + 5;
    };
    
    let titleFont = 'helvetica', bodyFont = 'helvetica', titleColor = '#000', bodyColor = '#111827';
    
    switch (theme) {
        case PdfTheme.Grimoire: titleFont = 'times'; titleColor = '#fef2f2'; bodyFont = 'times'; bodyColor = '#fecaca'; break;
        case PdfTheme.Atlas: titleFont = 'times'; titleColor = '#431407'; bodyFont = 'helvetica'; bodyColor = '#431407'; break;
        case PdfTheme.FieldJournal: titleFont = 'helvetica'; titleColor = '#3f3f46'; bodyFont = 'helvetica'; bodyColor = '#3f3f46'; break;
    }
    
    if (theme !== PdfTheme.Standard) drawPageTheme(doc, theme, 1, 1);
    
    addText(story.title, titleFont, 'bold', 28, titleColor, { align: 'center' });
    if (story.subtitle) addText(story.subtitle, bodyFont, 'italic', 14, bodyColor, { align: 'center' });
    doc.addPage(); yPos = 22;
    addText("Sinopse", titleFont, 'bold', 18, titleColor);
    addText(story.synopsis, bodyFont, 'normal', 11, bodyColor); yPos += 10;
    
    for (const chapter of story.chapters) {
        addText(`Capítulo ${chapter.number} - ${chapter.title}`, titleFont, 'bold', 16, titleColor);
        addText(`Resumo: ${chapter.summary}`, bodyFont, 'italic', 10, bodyColor); yPos += 2;
        addText(chapter.text, bodyFont, 'normal', 11, bodyColor); yPos += 10;
    }
    
    if (story.epilogue) { addText("Epílogo", titleFont, 'bold', 16, titleColor); addText(story.epilogue, bodyFont, 'normal', 11, bodyColor); }
    
    addRitualPagePdf(doc, theme);

    if (theme !== PdfTheme.Standard) {
        const pageCount = doc.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) { doc.setPage(i); drawPageTheme(doc, theme, i, pageCount); }
    }
    
    doc.save(`manuscrito_${story.title.replace(/\s/g, '_')}.pdf`);
};

export const exportAsDocx = async (bible: Record<string, ParsedRow[]>): Promise<void> => {
    const children = Object.entries(bible).flatMap(([key, parsedData]) => {
        const sectionContent = [new Paragraph({ text: key, heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 200 } })];
        if (parsedData.length > 0 && parsedData[0].Campo !== 'Conteúdo') {
            sectionContent.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [new TableRow({ children: ['Campo', 'Descrição'].map(header => new TableCell({ children: [new Paragraph({ text: header, bold: true })], shading: { fill: "4F46E5" }, borders: { top: { style: BorderStyle.SINGLE }, bottom: { style: BorderStyle.SINGLE }, left: { style: BorderStyle.SINGLE }, right: { style: BorderStyle.SINGLE } } })) }), ...parsedData.map(row => new TableRow({ children: [row.Campo, row.Descrição].map(cellText => new TableCell({ children: [new Paragraph(cellText)], borders: { top: { style: BorderStyle.SINGLE }, bottom: { style: BorderStyle.SINGLE }, left: { style: BorderStyle.SINGLE }, right: { style: BorderStyle.SINGLE } } })) }))] }));
        } else {
            sectionContent.push(new Paragraph(parsedData.length > 0 ? parsedData[0].Descrição : ''));
        }
        return sectionContent;
    });

    const ritualParagraph = new Paragraph({
        children: [
            new PageBreak(),
            new TextRun({
                text: "O mito foi forjado.",
                italics: true,
                size: 32,
            }),
            new TextRun({
                text: "Agora, ele vive em palavras.",
                italics: true,
                size: 32,
                break: 1,
            }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { before: 4000 }
    });
    
    children.push(ritualParagraph);

    const doc = new Document({ sections: [{ children }] });
    triggerDownload(await Packer.toBlob(doc), 'story_bible.docx');
};

export const exportAsCsv = async (bible: Record<string, ParsedRow[]>): Promise<void> => {
    const csvRows = ['"Section","Field","Description"'];
    for (const [key, parsedData] of Object.entries(bible)) {
        if (parsedData.length > 0) {
            if (parsedData[0].Campo === 'Conteúdo') {
                csvRows.push([escapeCsvCell(key), escapeCsvCell("Content"), escapeCsvCell(parsedData[0].Descrição)].join(','));
            } else {
                parsedData.forEach(row => csvRows.push([escapeCsvCell(key), escapeCsvCell(row.Campo), escapeCsvCell(row.Descrição)].join(',')));
            }
        }
    }
    triggerDownload(new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' }), 'story_bible.csv');
};