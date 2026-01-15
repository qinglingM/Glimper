"use client";

import { useState } from "react";
import FlowGuard from "@/components/FlowGuard";
import { readSettings, writeSettings } from "@/lib/settings";

export default function SettingsPage() {
  const [settings, setSettings] = useState(readSettings());

  const updateSetting = (key: keyof typeof settings) => {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    writeSettings(next);
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Settings</p>
        <h2 className="text-2xl font-semibold text-slate-900">Preferences</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-700">
          {([
            ["motion", "Motion", "Enable reveal animation"],
            ["sound", "Sound", "Keep ritual silent"],
            ["a11y", "A11y", "Use accessible defaults"]
          ] as const).map(([key, label, hint]) => (
            <label key={key} className="flex items-center gap-3">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-slate-300"
                checked={settings[key]}
                aria-label={`${label} setting`}
                onChange={() => updateSetting(key)}
              />
              <span>
                <span className="font-semibold">{label}</span>
                <span className="ml-2 text-xs uppercase tracking-wide text-slate-400">
                  {hint}
                </span>
              </span>
            </label>
          ))}
        </div>
      </section>
    </FlowGuard>
  );
}
