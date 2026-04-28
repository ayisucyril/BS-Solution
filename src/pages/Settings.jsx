import React from 'react';
import { useSettings } from '../context/SettingsContext';

const Settings = () => {
  const { settings, updateSetting, resetSettings } = useSettings();

  const fontSizes = [
    { value: 'small', label: 'Small (14px)' },
    { value: 'medium', label: 'Medium (16px)' },
    { value: 'large', label: 'Large (18px)' },
    { value: 'xlarge', label: 'Extra Large (20px)' }
  ];

  const fontFamilies = [
    { value: 'Inter', label: 'Inter' },
    { value: 'Roboto', label: 'Roboto' },
    { value: 'Open Sans', label: 'Open Sans' },
    { value: 'Lato', label: 'Lato' },
    { value: 'Montserrat', label: 'Montserrat' },
    { value: 'Syne', label: 'Syne' },
    { value: 'DM Sans', label: 'DM Sans' }
  ];

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' },
    { value: 'pt', label: 'Português' }
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Customize your BMS experience</p>
      </div>

      <div className="settings-content">
        {/* Appearance Section */}
        <div className="settings-section">
          <h2>Appearance</h2>

          <div className="setting-group">
            <label className="setting-label">Theme</label>
            <div className="theme-toggle">
              <button
                className={`theme-btn ${settings.theme === 'light' ? 'active' : ''}`}
                onClick={() => updateSetting('theme', 'light')}
              >
                <span className="theme-icon">☀️</span>
                Light
              </button>
              <button
                className={`theme-btn ${settings.theme === 'dark' ? 'active' : ''}`}
                onClick={() => updateSetting('theme', 'dark')}
              >
                <span className="theme-icon">🌙</span>
                Dark
              </button>
            </div>
          </div>

          <div className="setting-group">
            <label className="setting-label">Font Size</label>
            <select
              value={settings.fontSize}
              onChange={(e) => updateSetting('fontSize', e.target.value)}
              className="setting-select"
            >
              {fontSizes.map(size => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          <div className="setting-group">
            <label className="setting-label">Font Family</label>
            <select
              value={settings.fontFamily}
              onChange={(e) => updateSetting('fontFamily', e.target.value)}
              className="setting-select"
            >
              {fontFamilies.map(font => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="settings-section">
          <h2>Preferences</h2>

          <div className="setting-group">
            <label className="setting-label">Language</label>
            <select
              value={settings.language}
              onChange={(e) => updateSetting('language', e.target.value)}
              className="setting-select"
            >
              {languages.map(lang => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div className="setting-group">
            <label className="setting-label">Notifications</label>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="notifications"
                checked={settings.notifications}
                onChange={(e) => updateSetting('notifications', e.target.checked)}
              />
              <label htmlFor="notifications" className="toggle-slider"></label>
              <span className="toggle-label">
                {settings.notifications ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          <div className="setting-group">
            <label className="setting-label">Auto Save</label>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="autoSave"
                checked={settings.autoSave}
                onChange={(e) => updateSetting('autoSave', e.target.checked)}
              />
              <label htmlFor="autoSave" className="toggle-slider"></label>
              <span className="toggle-label">
                {settings.autoSave ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </div>

        {/* System Section */}
        <div className="settings-section">
          <h2>System</h2>

          <div className="setting-group">
            <label className="setting-label">Data Export</label>
            <button className="setting-btn secondary">
              Export Data
            </button>
          </div>

          <div className="setting-group">
            <label className="setting-label">Cache Management</label>
            <button className="setting-btn secondary">
              Clear Cache
            </button>
          </div>

          <div className="setting-group">
            <label className="setting-label">Reset Settings</label>
            <button
              className="setting-btn danger"
              onClick={() => {
                if (window.confirm('Are you sure you want to reset all settings to default?')) {
                  resetSettings();
                }
              }}
            >
              Reset to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;