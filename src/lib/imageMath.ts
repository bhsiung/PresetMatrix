import type { Settings } from '../types';

export const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export const normalizeSettings = (settings: Settings): Settings => ({
  shadow: clamp(settings.shadow, -100, 100),
  temperature: clamp(settings.temperature, -100, 100),
  tint: clamp(settings.tint, -100, 100),
  curve: clamp(settings.curve, -100, 100),
  sharpening: clamp(settings.sharpening, 0, 100)
});

export const settingsToCssFilter = (settings: Settings): string => {
  const s = normalizeSettings(settings);
  const brightness = 100 + s.shadow * 0.35;
  const contrast = 100 + s.curve * 0.25;
  const saturate = 100 + s.tint * 0.3;
  const hueRotate = s.temperature * 0.4;
  const sharp = 100 + s.sharpening * 0.35;

  return `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg) drop-shadow(0 0 ${s.sharpening * 0.06}px rgba(0,0,0,0.45)) sepia(${(sharp - 100) * 0.04}%)`;
};

export const settingsSummary = (settings: Settings): string => {
  const s = normalizeSettings(settings);
  return `Shadow ${s.shadow}, WB ${s.temperature}/${s.tint}, Curve ${s.curve}, Sharp ${s.sharpening}`;
};
