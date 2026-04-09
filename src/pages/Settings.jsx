import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, Lock, Eye, Globe, MessageSquare, Volume2, Moon, Save, Loader2 } from 'lucide-react';
import { getUserSettings, saveUserSettings, mapSettingsToState, mapStateToDatabaseSettings } from '../services/settingsService';

export default function Settings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    privacyMode: false,
    twoFactorAuth: false,
    dataCollection: true,
    soundEnabled: true,
    darkMode: localStorage.getItem('darkMode') === 'true' || false,
    language: 'English',
    theme: 'Light'
  });

  const [activeTab, setActiveTab] = useState('notifications');
  const [saveMessage, setSaveMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load settings from Supabase on mount
  useEffect(() => {
    const loadSettings = async () => {
      if (user?.id) {
        try {
          setIsLoading(true);
          const dbSettings = await getUserSettings(user.id);
          if (dbSettings) {
            const mappedSettings = mapSettingsToState(dbSettings);
            setSettings(mappedSettings);
            // Apply dark mode if saved
            if (mappedSettings.darkMode) {
              document.documentElement.classList.add('dark-mode');
              localStorage.setItem('darkMode', 'true');
            }
          }
        } catch (err) {
          console.error('Error loading settings:', err);
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadSettings();
  }, [user?.id]);

  // Apply dark theme when darkMode changes
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'false');
    }
  }, [settings.darkMode]);

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSelectChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async () => {
    if (!user?.id) {
      setSaveMessage('Error: User not authenticated');
      return;
    }

    try {
      setIsSaving(true);
      const dbSettings = mapStateToDatabaseSettings(settings);
      await saveUserSettings(user.id, dbSettings);
      setSaveMessage('Settings saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      console.error('Error saving settings:', err);
      setSaveMessage('Error saving settings. Please try again.');
      setTimeout(() => setSaveMessage(''), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="settings-page">
      {isLoading ? (
        <div className="settings-loading">
          <Loader2 size={48} className="loading-spinner" />
          <p>Loading your settings...</p>
        </div>
      ) : (
      <div className="settings-container">
        {/* Sidebar */}
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            <button
              className={`settings-tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={20} />
              <span>Notifications</span>
            </button>
            <button
              className={`settings-tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
              onClick={() => setActiveTab('privacy')}
            >
              <Lock size={20} />
              <span>Privacy & Security</span>
            </button>
            <button
              className={`settings-tab-btn ${activeTab === 'display' ? 'active' : ''}`}
              onClick={() => setActiveTab('display')}
            >
              <Eye size={20} />
              <span>Display & Appearance</span>
            </button>
            <button
              className={`settings-tab-btn ${activeTab === 'language' ? 'active' : ''}`}
              onClick={() => setActiveTab('language')}
            >
              <Globe size={20} />
              <span>Language & Region</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="settings-content">
          {/* Save Message */}
          {saveMessage && (
            <div className="save-message">
              ✅ {saveMessage}
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <section className="settings-section">
              <h2>Notification Preferences</h2>
              <p className="section-description">Choose how you want to receive updates and notifications</p>

              <div className="settings-group">
                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Email Notifications</h3>
                    <p>Receive updates and alerts via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={() => handleToggle('emailNotifications')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Push Notifications</h3>
                    <p>Get instant alerts on your device</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.pushNotifications}
                      onChange={() => handleToggle('pushNotifications')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>SMS Notifications</h3>
                    <p>Receive text messages for important updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.smsNotifications}
                      onChange={() => handleToggle('smsNotifications')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Sound Enabled</h3>
                    <p>Play notification sounds</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.soundEnabled}
                      onChange={() => handleToggle('soundEnabled')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </section>
          )}

          {/* Privacy & Security Tab */}
          {activeTab === 'privacy' && (
            <section className="settings-section">
              <h2>Privacy & Security</h2>
              <p className="section-description">Manage your account security and privacy settings</p>

              <div className="settings-group">
                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Two-Factor Authentication</h3>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth}
                      onChange={() => handleToggle('twoFactorAuth')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Privacy Mode</h3>
                    <p>Hide your profile from other users</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.privacyMode}
                      onChange={() => handleToggle('privacyMode')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Data Collection</h3>
                    <p>Allow us to collect usage data to improve your experience</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.dataCollection}
                      onChange={() => handleToggle('dataCollection')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <button className="btn btn-secondary settings-action-btn">
                  <Lock size={18} />
                  Change Password
                </button>
              </div>
            </section>
          )}

          {/* Display & Appearance Tab */}
          {activeTab === 'display' && (
            <section className="settings-section">
              <h2>Display & Appearance</h2>
              <p className="section-description">Customize how EcoTrack looks and feels</p>

              <div className="settings-group">
                <div className="setting-item full-width">
                  <div className="setting-info">
                    <h3>Theme</h3>
                    <p>Choose your preferred color theme</p>
                  </div>
                  <select
                    value={settings.theme}
                    onChange={(e) => handleSelectChange('theme', e.target.value)}
                    className="settings-select"
                  >
                    <option>Light</option>
                    <option>Dark</option>
                    <option>Auto</option>
                  </select>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h3>Dark Mode</h3>
                    <p>Enable dark theme for better visibility at night</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.darkMode}
                      onChange={() => handleToggle('darkMode')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </section>
          )}

          {/* Language & Region Tab */}
          {activeTab === 'language' && (
            <section className="settings-section">
              <h2>Language & Region</h2>
              <p className="section-description">Set your preferred language and regional settings</p>

              <div className="settings-group">
                <div className="setting-item full-width">
                  <div className="setting-info">
                    <h3>Language</h3>
                    <p>Choose your preferred language</p>
                  </div>
                  <select
                    value={settings.language}
                    onChange={(e) => handleSelectChange('language', e.target.value)}
                    className="settings-select"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
              </div>
            </section>
          )}

          {/* Save Button */}
          <div className="settings-footer">
            <button 
              className="btn btn-primary" 
              onClick={handleSave}
              disabled={isSaving}
              style={{ opacity: isSaving ? 0.7 : 1, pointerEvents: isSaving ? 'none' : 'auto' }}
            >
              {isSaving ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={18} />}
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </main>
      </div>
      )}
    </div>
  );
}
