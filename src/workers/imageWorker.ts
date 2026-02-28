/// <reference lib="webworker" />

import type { Settings } from '../types';

type Task = {
  taskId: string;
  photoId: string;
  mode: 'apply' | 'batch' | 'export';
  settings: Settings;
};

type ProgressMessage = {
  type: 'progress';
  taskId: string;
  photoId: string;
  value: number;
};

type DoneMessage = {
  type: 'done';
  taskId: string;
  photoId: string;
  settings: Settings;
};

const postProgress = (message: ProgressMessage | DoneMessage): void => {
  self.postMessage(message);
};

self.onmessage = (event: MessageEvent<Task>) => {
  const task = event.data;

  postProgress({
    type: 'progress',
    taskId: task.taskId,
    photoId: task.photoId,
    value: 30
  });

  setTimeout(() => {
    postProgress({
      type: 'progress',
      taskId: task.taskId,
      photoId: task.photoId,
      value: 72
    });

    setTimeout(() => {
      postProgress({
        type: 'done',
        taskId: task.taskId,
        photoId: task.photoId,
        settings: task.settings
      });
    }, task.mode === 'batch' ? 260 : 180);
  }, 110);
};

export {};
