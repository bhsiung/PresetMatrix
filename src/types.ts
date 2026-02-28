export type ExportFormat = 'jpg' | 'avif';

export type Settings = {
  shadow: number;
  temperature: number;
  tint: number;
  curve: number;
  sharpening: number;
};

export type Photo = {
  id: string;
  name: string;
  src: string;
  settings: Settings;
  presetName: string | null;
  processing: boolean;
};

export type Preset = {
  id: string;
  name: string;
  settings: Settings;
};

export const DEFAULT_SETTINGS: Settings = {
  shadow: 0,
  temperature: 0,
  tint: 0,
  curve: 0,
  sharpening: 0
};
