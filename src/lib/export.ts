import type { ExportFormat } from '../types';

export const mimeForFormat = (format: ExportFormat): string =>
  format === 'jpg' ? 'image/jpeg' : 'image/avif';

export const filenameForExport = (photoName: string, format: ExportFormat): string => {
  const base = photoName.replace(/\.[^.]+$/, '');
  return `${base}.${format}`;
};

export const isAvifSupported = (canvas: HTMLCanvasElement): Promise<boolean> =>
  new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(Boolean(blob)), 'image/avif', 0.9);
  });
