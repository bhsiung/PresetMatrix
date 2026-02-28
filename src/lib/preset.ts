import type { Preset, Settings } from '../types';
import { normalizeSettings } from './imageMath';

export const createPreset = (name: string, settings: Settings): Preset => ({
  id: `preset-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  name: name.trim(),
  settings: normalizeSettings(settings)
});

export const applyPresetSettings = (settings: Settings, preset: Preset): Settings => ({
  ...settings,
  ...preset.settings
});

export const presetDisplayName = (name: string | null): string => (name ? name : 'No preset');
