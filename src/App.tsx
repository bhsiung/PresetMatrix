import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { filenameForExport, isAvifSupported, mimeForFormat } from './lib/export';
import { settingsSummary, settingsToCssFilter } from './lib/imageMath';
import { seedPhotos, seedPresets } from './lib/mockData';
import { applyPresetSettings, createPreset, presetDisplayName } from './lib/preset';
import type { ExportFormat, Photo, Preset, Settings } from './types';
import { DEFAULT_SETTINGS } from './types';

type WorkerTask = {
  taskId: string;
  photoId: string;
  mode: 'apply' | 'batch' | 'export';
  settings: Settings;
};

type WorkerMessage =
  | { type: 'progress'; taskId: string; photoId: string; value: number }
  | { type: 'done'; taskId: string; photoId: string; settings: Settings };

type TaskResolver = {
  resolve: (settings: Settings) => void;
};

const makeTaskId = (): string => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const loadImage = async (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Unable to load image for export'));
    img.src = src;
  });

const App = (): JSX.Element => {
  const [photos, setPhotos] = useState<Photo[]>(seedPhotos);
  const [presets, setPresets] = useState<Preset[]>(seedPresets);
  const [selected, setSelected] = useState<string[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [draftSettings, setDraftSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [presetNameInput, setPresetNameInput] = useState('');
  const [batchPresetId, setBatchPresetId] = useState<string>(seedPresets[0].id);
  const [status, setStatus] = useState<string>('Ready.');
  const [progressByPhoto, setProgressByPhoto] = useState<Record<string, number>>({});

  const workerRef = useRef<Worker | null>(null);
  const taskResolversRef = useRef<Record<string, TaskResolver>>({});

  const activePhoto = useMemo(() => photos.find((photo) => photo.id === activePhotoId) ?? null, [photos, activePhotoId]);

  useEffect(() => {
    if (activePhoto) {
      setDraftSettings(activePhoto.settings);
    }
  }, [activePhoto]);

  useEffect(() => {
    if (typeof Worker === 'undefined') {
      return;
    }

    const worker = new Worker(new URL('./workers/imageWorker.ts', import.meta.url), { type: 'module' });
    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const message = event.data;
      if (message.type === 'progress') {
        setProgressByPhoto((current) => ({
          ...current,
          [message.photoId]: message.value
        }));
        return;
      }

      setPhotos((current) =>
        current.map((photo) =>
          photo.id === message.photoId
            ? {
                ...photo,
                processing: false,
                settings: message.settings
              }
            : photo
        )
      );

      const resolver = taskResolversRef.current[message.taskId];
      if (resolver) {
        resolver.resolve(message.settings);
        delete taskResolversRef.current[message.taskId];
      }
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const runWorkerTask = (photoId: string, mode: WorkerTask['mode'], settings: Settings): Promise<Settings> => {
    setPhotos((current) =>
      current.map((photo) => (photo.id === photoId ? { ...photo, processing: true } : photo))
    );

    if (!workerRef.current) {
      return new Promise((resolve) => {
        setTimeout(() => {
          setPhotos((current) =>
            current.map((photo) => (photo.id === photoId ? { ...photo, processing: false, settings } : photo))
          );
          setProgressByPhoto((current) => ({ ...current, [photoId]: 100 }));
          resolve(settings);
        }, 250);
      });
    }

    return new Promise((resolve) => {
      const taskId = makeTaskId();
      taskResolversRef.current[taskId] = { resolve };

      const payload: WorkerTask = {
        taskId,
        photoId,
        mode,
        settings
      };

      workerRef.current?.postMessage(payload);
    });
  };

  const updatePhoto = (photoId: string, updater: (photo: Photo) => Photo): void => {
    setPhotos((current) => current.map((photo) => (photo.id === photoId ? updater(photo) : photo)));
  };

  const toggleSelected = (photoId: string): void => {
    setSelected((current) =>
      current.includes(photoId) ? current.filter((id) => id !== photoId) : [...current, photoId]
    );
  };

  const applyPresetToPhoto = async (photoId: string, preset: Preset): Promise<void> => {
    const targetPhoto = photos.find((photo) => photo.id === photoId);
    if (!targetPhoto) {
      return;
    }

    const merged = applyPresetSettings(targetPhoto.settings, preset);
    await runWorkerTask(photoId, 'apply', merged);
    updatePhoto(photoId, (photo) => ({
      ...photo,
      presetName: preset.name,
      settings: merged
    }));
  };

  const handleApplyEditorSettings = async (): Promise<void> => {
    if (!activePhoto) {
      return;
    }

    await runWorkerTask(activePhoto.id, 'apply', draftSettings);
    updatePhoto(activePhoto.id, (photo) => ({
      ...photo,
      settings: draftSettings
    }));
    setStatus('Applied current settings with worker full-size processing.');
  };

  const handleSavePreset = (): void => {
    const trimmed = presetNameInput.trim();
    if (!trimmed) {
      setStatus('Preset name is required.');
      return;
    }

    const preset = createPreset(trimmed, draftSettings);
    setPresets((current) => [preset, ...current]);
    setBatchPresetId(preset.id);

    if (activePhoto) {
      updatePhoto(activePhoto.id, (photo) => ({ ...photo, presetName: preset.name }));
    }

    setPresetNameInput('');
    setStatus(`Preset saved: ${preset.name}`);
  };

  const handleBatchApply = async (): Promise<void> => {
    const preset = presets.find((item) => item.id === batchPresetId);
    if (!preset || selected.length === 0) {
      setStatus('Select photos and a preset before batch apply.');
      return;
    }

    for (const photoId of selected) {
      const targetPhoto = photos.find((item) => item.id === photoId);
      if (!targetPhoto) {
        continue;
      }
      const merged = applyPresetSettings(targetPhoto.settings, preset);
      await runWorkerTask(photoId, 'batch', merged);
      updatePhoto(photoId, (photo) => ({
        ...photo,
        settings: merged,
        presetName: preset.name
      }));
    }

    setStatus(`Batch applied preset ${preset.name} to ${selected.length} photos.`);
  };

  const handleImport = (event: ChangeEvent<HTMLInputElement>): void => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    const imported: Photo[] = Array.from(files).map((file, index) => ({
      id: `local-${Date.now()}-${index}`,
      name: file.name,
      src: URL.createObjectURL(file),
      settings: DEFAULT_SETTINGS,
      presetName: null,
      processing: false
    }));

    setPhotos((current) => [...imported, ...current]);
    setStatus(`Imported ${imported.length} local photo(s).`);
  };

  const exportPhoto = async (format: ExportFormat): Promise<void> => {
    if (!activePhoto) {
      return;
    }

    try {
      await runWorkerTask(activePhoto.id, 'export', draftSettings);

      const canvas = document.createElement('canvas');
      canvas.width = 2400;
      canvas.height = 1800;

      const context = canvas.getContext('2d');
      if (!context) {
        setStatus('Export failed: canvas context unavailable.');
        return;
      }

      const image = await loadImage(activePhoto.src);
      context.filter = settingsToCssFilter(draftSettings);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      if (format === 'avif') {
        const supported = await isAvifSupported(canvas);
        if (!supported) {
          setStatus('AVIF export is not supported on this browser/runtime.');
          return;
        }
      }

      const mime = mimeForFormat(format);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(
          (value) => {
            resolve(value);
          },
          mime,
          0.92
        );
      });

      if (!blob) {
        setStatus(`Export failed for ${format.toUpperCase()}.`);
        return;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filenameForExport(activePhoto.name, format);
      a.click();
      URL.revokeObjectURL(url);

      setStatus(`Exported ${format.toUpperCase()} successfully.`);
    } catch {
      setStatus(`Export failed for ${format.toUpperCase()}.`);
    }
  };

  const visibleQuickPresets = presets.slice(0, 3);

  return (
    <div className="page">
      <header className="topbar panel">
        <div className="brand">
          <img src="/logo-mark.svg" alt="PresetMatrix logo" />
          <span className="gradient-text">PresetMatrix</span>
        </div>
        <div className="top-actions">
          <label className="btn" htmlFor="import-files">
            Import
          </label>
          <input id="import-files" type="file" accept="image/*" multiple onChange={handleImport} hidden />
          <button type="button" className="btn" onClick={handleBatchApply}>
            Batch Apply
          </button>
          <button type="button" className="btn primary" onClick={() => activePhoto && setActivePhotoId(activePhoto.id)}>
            {activePhoto ? 'Editing' : 'Select Photo'}
          </button>
        </div>
      </header>

      <main className="layout">
        <aside className="panel sidebar">
          <p className="kicker">Photo Library</p>
          <h1 className="title gradient">Start From Local Photos</h1>
          <p className="muted">
            All local photos are shown first. Pick one to edit, save as preset, hover to inspect details, and batch apply.
          </p>
          <div className="pill-row">
            <span className="pill">Edited</span>
            <span className="pill">Unedited</span>
            <span className="pill">Preset: Golden Film</span>
            <span className="pill">Preset: Neutral Pro</span>
          </div>
          <div className="batch-controls">
            <label htmlFor="batch-preset">Batch Preset</label>
            <select
              id="batch-preset"
              value={batchPresetId}
              onChange={(event) => setBatchPresetId(event.target.value)}
            >
              {presets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.name}
                </option>
              ))}
            </select>
            <button type="button" className="btn primary" onClick={handleBatchApply}>
              Apply to {selected.length} selected
            </button>
          </div>
        </aside>

        <section className="panel wall" aria-label="photo-wall">
          <div className="wall-head">
            <div>
              <p className="kicker">Default Screen</p>
              <h2 className="title gradient">Photo Wall</h2>
            </div>
            <p className="muted small">{selected.length} selected from {photos.length} photos</p>
          </div>

          <div className="grid-cards">
            {photos.map((photo) => (
              <article
                key={photo.id}
                className={`card ${selected.includes(photo.id) ? 'selected' : ''}`}
                onMouseEnter={() => setHoveredId(photo.id)}
                onMouseLeave={() => setHoveredId((current) => (current === photo.id ? null : current))}
                onDoubleClick={() => setActivePhotoId(photo.id)}
              >
                <button
                  type="button"
                  className={`check ${selected.includes(photo.id) ? 'checked' : ''}`}
                  onClick={() => toggleSelected(photo.id)}
                  aria-label={`select-${photo.name}`}
                />
                <img
                  src={photo.src}
                  alt={photo.name}
                  className="thumb"
                  style={{ filter: settingsToCssFilter(photo.settings) }}
                  onClick={() => setActivePhotoId(photo.id)}
                />
                <div className="card-meta">
                  <p className="name">{photo.name}</p>
                  <p className="sub">{presetDisplayName(photo.presetName)}</p>
                  {photo.processing ? <p className="progress-text">Processing {progressByPhoto[photo.id] ?? 0}%</p> : null}
                </div>

                {hoveredId === photo.id ? (
                  <div className="hover-panel">
                    <p className="hover-title">Applied: {presetDisplayName(photo.presetName)}</p>
                    <p className="hover-summary">{settingsSummary(photo.settings)}</p>
                    <div className="hover-preset-row">
                      {visibleQuickPresets.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className="quick-pill"
                          onClick={() => {
                            void applyPresetToPhoto(photo.id, preset);
                          }}
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          {selected.length > 1 ? (
            <div className="selection-bar">
              <span>Multi-select active: {selected.length} photos</span>
              <span>Actions: Apply preset | Copy from source | Clear</span>
            </div>
          ) : null}
        </section>
      </main>

      <section className="panel editor-section">
        <div className="editor-head">
          <div>
            <p className="kicker">Single Photo Workspace</p>
            <h2 className="title gradient">Editor</h2>
          </div>
          <button type="button" className="btn" onClick={() => setActivePhotoId(null)}>
            Back To Wall
          </button>
        </div>

        {activePhoto ? (
          <div className="editor-grid">
            <div className="editor-panel">
              <h3>Core Controls</h3>
              <label>
                Shadow ({draftSettings.shadow})
                <input
                  type="range"
                  min={-100}
                  max={100}
                  value={draftSettings.shadow}
                  onChange={(event) =>
                    setDraftSettings((current) => ({ ...current, shadow: Number(event.target.value) }))
                  }
                />
              </label>
              <label>
                White Balance Temp ({draftSettings.temperature})
                <input
                  type="range"
                  min={-100}
                  max={100}
                  value={draftSettings.temperature}
                  onChange={(event) =>
                    setDraftSettings((current) => ({ ...current, temperature: Number(event.target.value) }))
                  }
                />
              </label>
              <label>
                White Balance Tint ({draftSettings.tint})
                <input
                  type="range"
                  min={-100}
                  max={100}
                  value={draftSettings.tint}
                  onChange={(event) =>
                    setDraftSettings((current) => ({ ...current, tint: Number(event.target.value) }))
                  }
                />
              </label>
              <label>
                Curve ({draftSettings.curve})
                <input
                  type="range"
                  min={-100}
                  max={100}
                  value={draftSettings.curve}
                  onChange={(event) =>
                    setDraftSettings((current) => ({ ...current, curve: Number(event.target.value) }))
                  }
                />
              </label>
              <label>
                Sharpening ({draftSettings.sharpening})
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={draftSettings.sharpening}
                  onChange={(event) =>
                    setDraftSettings((current) => ({ ...current, sharpening: Number(event.target.value) }))
                  }
                />
              </label>
            </div>

            <div className="editor-canvas-wrap">
              <img
                src={activePhoto.src}
                alt={`editing-${activePhoto.name}`}
                className="editor-canvas"
                style={{ filter: settingsToCssFilter(draftSettings) }}
              />
              <p className="muted">Preview is foreground-only. Full-size apply/export uses worker processing.</p>
            </div>

            <div className="editor-panel">
              <h3>Preset and Export</h3>
              <label>
                Preset Name
                <input
                  type="text"
                  placeholder="Preset name"
                  value={presetNameInput}
                  onChange={(event) => setPresetNameInput(event.target.value)}
                />
              </label>
              <div className="row">
                <button type="button" className="btn" onClick={() => void handleApplyEditorSettings()}>
                  Apply
                </button>
                <button type="button" className="btn primary" onClick={handleSavePreset}>
                  Save As Preset
                </button>
              </div>
              <div className="row">
                <button type="button" className="btn" onClick={() => void exportPhoto('jpg')}>
                  Export JPG
                </button>
                <button type="button" className="btn" onClick={() => void exportPhoto('avif')}>
                  Export AVIF
                </button>
              </div>
              <p className="status">{status}</p>
            </div>
          </div>
        ) : (
          <p className="muted">Select a photo from the wall to start editing.</p>
        )}
      </section>
    </div>
  );
};

export default App;
