export interface FeatureFlagConfig {
  [key: string]: boolean;
}

export const DEFAULT_FLAGS: FeatureFlagConfig = {
  'new-ui-panel': false,
  'advanced-search': false,
  'dark-mode': true,
  'experimental-graph': false,
};

class FeatureFlagService {
  private flags: FeatureFlagConfig;

  constructor() {
    this.flags = { ...DEFAULT_FLAGS };
    this.loadFromLocalStorage();
  }

  private loadFromLocalStorage(): void {
    try {
      const saved = localStorage.getItem('featureFlags');
      if (saved) {
        this.flags = { ...this.flags, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to load feature flags from localStorage', e);
    }
  }

  private saveToLocalStorage(): void {
    try {
      localStorage.setItem('featureFlags', JSON.stringify(this.flags));
    } catch (e) {
      console.warn('Failed to save feature flags to localStorage', e);
    }
  }

  isFeatureEnabled(flagName: string): boolean {
    return this.flags[flagName] ?? false;
  }

  setFeatureFlag(flagName: string, enabled: boolean): void {
    this.flags[flagName] = enabled;
    this.saveToLocalStorage();
  }

  getAllFlags(): FeatureFlagConfig {
    return { ...this.flags };
  }

  resetToDefaults(): void {
    this.flags = { ...DEFAULT_FLAGS };
    this.saveToLocalStorage();
  }
}

export const featureFlags = new FeatureFlagService();

