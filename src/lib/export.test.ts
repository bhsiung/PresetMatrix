import { describe, expect, it, vi } from 'vitest';
import { filenameForExport, isAvifSupported, mimeForFormat } from './export';

describe('export helpers', () => {
  it('maps mime types', () => {
    expect(mimeForFormat('jpg')).toBe('image/jpeg');
    expect(mimeForFormat('avif')).toBe('image/avif');
  });

  it('creates export filename', () => {
    expect(filenameForExport('IMG_001.CR3', 'jpg')).toBe('IMG_001.jpg');
    expect(filenameForExport('photo.png', 'avif')).toBe('photo.avif');
  });

  it('checks avif support from canvas blob result', async () => {
    const canvas = document.createElement('canvas');
    canvas.toBlob = vi.fn((cb: BlobCallback) => cb(new Blob(['ok'])));
    await expect(isAvifSupported(canvas)).resolves.toBe(true);

    canvas.toBlob = vi.fn((cb: BlobCallback) => cb(null));
    await expect(isAvifSupported(canvas)).resolves.toBe(false);
  });
});
