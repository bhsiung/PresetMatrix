import type { Photo, Preset } from '../types';
import { DEFAULT_SETTINGS } from '../types';

const gradientSvg = (label: string, c1: string, c2: string, c3: string): string => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='900'>
<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
<stop offset='0%' stop-color='${c1}'/><stop offset='50%' stop-color='${c2}'/><stop offset='100%' stop-color='${c3}'/>
</linearGradient></defs>
<rect width='100%' height='100%' fill='url(#g)'/>
<text x='70' y='820' fill='rgba(255,255,255,0.72)' font-size='72' font-family='Arial'>${label}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const seedPresets: Preset[] = [
  {
    id: 'preset-golden-film',
    name: 'Golden Film',
    settings: { shadow: 16, temperature: 18, tint: 7, curve: 22, sharpening: 24 }
  },
  {
    id: 'preset-neutral-pro',
    name: 'Neutral Pro',
    settings: { shadow: 6, temperature: 0, tint: 0, curve: 10, sharpening: 16 }
  },
  {
    id: 'preset-street-soft',
    name: 'Street Soft',
    settings: { shadow: -8, temperature: -10, tint: 4, curve: -6, sharpening: 20 }
  }
];

export const seedPhotos: Photo[] = [
  { id: 'p1', name: 'IMG_2041.CR3', src: gradientSvg('IMG_2041', '#93a5c9', '#8ea6d0', '#c1ac9a'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p2', name: 'IMG_2042.CR3', src: gradientSvg('IMG_2042', '#7d92b6', '#a792b0', '#b7c6ce'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p3', name: 'IMG_2043.CR3', src: gradientSvg('IMG_2043', '#a6b6c6', '#92a7cb', '#cba892'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p4', name: 'IMG_2044.CR3', src: gradientSvg('IMG_2044', '#9eacbf', '#9ca8be', '#cab987'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p5', name: 'IMG_2045.CR3', src: gradientSvg('IMG_2045', '#95a9c3', '#89a6cf', '#bea796'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p6', name: 'IMG_2046.CR3', src: gradientSvg('IMG_2046', '#99adcb', '#9d9fc2', '#c7b29a'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p7', name: 'IMG_2047.CR3', src: gradientSvg('IMG_2047', '#94a9bf', '#8ca6c3', '#c8a995'), settings: DEFAULT_SETTINGS, presetName: null, processing: false },
  { id: 'p8', name: 'IMG_2048.CR3', src: gradientSvg('IMG_2048', '#96abc2', '#8fa5ce', '#bfa48e'), settings: DEFAULT_SETTINGS, presetName: null, processing: false }
];
