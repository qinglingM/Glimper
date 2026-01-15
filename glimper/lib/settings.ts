import { readStorage, writeStorage } from "./storage";

const SETTINGS_KEY = "glimper.settings";

export type Settings = {
  motion: boolean;
  sound: boolean;
  a11y: boolean;
};

const defaultSettings: Settings = {
  motion: true,
  sound: false,
  a11y: true
};

export const readSettings = () => readStorage(SETTINGS_KEY, defaultSettings);

export const writeSettings = (settings: Settings) => {
  writeStorage(SETTINGS_KEY, settings);
};
