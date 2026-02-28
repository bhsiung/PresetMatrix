import { describe, expect, it } from 'vitest';
import { applyPresetSettings, createPreset, presetDisplayName } from './preset';

describe('preset helpers', () => {
  it('creates a preset with normalized settings', () => {
    const preset = createPreset(' My Preset ', {
      shadow: 120,
      temperature: 3,
      tint: 1,
      curve: -2,
      sharpening: 130
    });

    expect(preset.name).toBe('My Preset');
    expect(preset.settings.shadow).toBe(100);
    expect(preset.settings.sharpening).toBe(100);
    expect(preset.id.startsWith('preset-')).toBe(true);
  });

  it('applies preset settings', () => {
    const output = applyPresetSettings(
      { shadow: 1, temperature: 2, tint: 3, curve: 4, sharpening: 5 },
      {
        id: 'p',
        name: 'n',
        settings: { shadow: 9, temperature: 8, tint: 7, curve: 6, sharpening: 5 }
      }
    );

    expect(output).toEqual({ shadow: 9, temperature: 8, tint: 7, curve: 6, sharpening: 5 });
  });

  it('handles display names', () => {
    expect(presetDisplayName('Name')).toBe('Name');
    expect(presetDisplayName(null)).toBe('No preset');
  });
});
