import { describe, expect, it } from 'vitest';
import { clamp, normalizeSettings, settingsSummary, settingsToCssFilter } from './imageMath';

describe('imageMath', () => {
  it('clamps numbers to range', () => {
    expect(clamp(120, -100, 100)).toBe(100);
    expect(clamp(-120, -100, 100)).toBe(-100);
    expect(clamp(20, -100, 100)).toBe(20);
  });

  it('normalizes settings', () => {
    expect(
      normalizeSettings({
        shadow: 120,
        temperature: -120,
        tint: 90,
        curve: -140,
        sharpening: 101
      })
    ).toEqual({
      shadow: 100,
      temperature: -100,
      tint: 90,
      curve: -100,
      sharpening: 100
    });
  });

  it('builds css filter string', () => {
    const filter = settingsToCssFilter({
      shadow: 10,
      temperature: 5,
      tint: 2,
      curve: 1,
      sharpening: 3
    });

    expect(filter).toContain('brightness(');
    expect(filter).toContain('contrast(');
    expect(filter).toContain('hue-rotate(');
  });

  it('creates a readable summary', () => {
    expect(
      settingsSummary({
        shadow: 4,
        temperature: 8,
        tint: -2,
        curve: 11,
        sharpening: 20
      })
    ).toBe('Shadow 4, WB 8/-2, Curve 11, Sharp 20');
  });
});
