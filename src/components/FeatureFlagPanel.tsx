import React, { useState, useEffect } from 'react';
import { featureFlags, DEFAULT_FLAGS } from '../utils/featureFlags';

export const FeatureFlagPanel: React.FC = () => {
  const [flags, setFlags] = useState(featureFlags.getAllFlags());

  useEffect(() => {
    const interval = setInterval(() => {
      setFlags(featureFlags.getAllFlags());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggle = (flagName: string) => {
    const current = featureFlags.isFeatureEnabled(flagName);
    featureFlags.setFeatureFlag(flagName, !current);
    setFlags(featureFlags.getAllFlags());
    window.location.reload();
  };

  const handleReset = () => {
    featureFlags.resetToDefaults();
    setFlags(featureFlags.getAllFlags());
    window.location.reload();
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 z-50 max-w-xs">
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
        🚩 Feature Flags
      </h3>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {Object.entries(flags).map(([name, enabled]) => (
          <label key={name} className="flex items-center justify-between text-xs cursor-pointer hover:bg-gray-50 p-1 rounded">
            <span>{name}</span>
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => handleToggle(name)}
              className="w-4 h-4"
            />
          </label>
        ))}
      </div>
      <button
        onClick={handleReset}
        className="mt-3 w-full text-xs bg-gray-100 hover:bg-gray-200 py-1 rounded"
      >
        重置为默认值
      </button>
    </div>
  );
};

