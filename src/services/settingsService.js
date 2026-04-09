import { supabase } from '../utils/supabaseClient';

// Get user settings from database
export const getUserSettings = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      // PGRST116 means no rows returned, which is expected for new users
      console.error('Error fetching settings:', error);
    }

    return data || null;
  } catch (err) {
    console.error('Error in getUserSettings:', err);
    return null;
  }
};

// Save or update user settings
export const saveUserSettings = async (userId, settings) => {
  try {
    // First check if user settings exist
    const { data: existingSettings } = await supabase
      .from('user_settings')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (existingSettings) {
      // Update existing settings
      const { data, error } = await supabase
        .from('user_settings')
        .update({
          email_notifications: settings.emailNotifications,
          push_notifications: settings.pushNotifications,
          sms_notifications: settings.smsNotifications,
          privacy_mode: settings.privacyMode,
          two_factor_auth: settings.twoFactorAuth,
          data_collection: settings.dataCollection,
          sound_enabled: settings.soundEnabled,
          dark_mode: settings.darkMode,
          language: settings.language,
          theme: settings.theme,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId)
        .select()
        .single();

      if (error) {
        console.error('Error updating settings:', error);
        return null;
      }
      return data;
    } else {
      // Create new settings for user
      const { data, error } = await supabase
        .from('user_settings')
        .insert([
          {
            user_id: userId,
            email_notifications: settings.emailNotifications,
            push_notifications: settings.pushNotifications,
            sms_notifications: settings.smsNotifications,
            privacy_mode: settings.privacyMode,
            two_factor_auth: settings.twoFactorAuth,
            data_collection: settings.dataCollection,
            sound_enabled: settings.soundEnabled,
            dark_mode: settings.darkMode,
            language: settings.language,
            theme: settings.theme,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Error creating settings:', error);
        return null;
      }
      return data;
    }
  } catch (err) {
    console.error('Error in saveUserSettings:', err);
    return null;
  }
};

// Map database settings to component state format
export const mapSettingsToState = (dbSettings) => {
  if (!dbSettings) return null;

  return {
    emailNotifications: dbSettings.email_notifications,
    pushNotifications: dbSettings.push_notifications,
    smsNotifications: dbSettings.sms_notifications,
    privacyMode: dbSettings.privacy_mode,
    twoFactorAuth: dbSettings.two_factor_auth,
    dataCollection: dbSettings.data_collection,
    soundEnabled: dbSettings.sound_enabled,
    darkMode: dbSettings.dark_mode,
    language: dbSettings.language,
    theme: dbSettings.theme,
  };
};

// Map component state to database format
export const mapStateToDatabaseSettings = (state) => {
  return {
    emailNotifications: state.emailNotifications,
    pushNotifications: state.pushNotifications,
    smsNotifications: state.smsNotifications,
    privacyMode: state.privacyMode,
    twoFactorAuth: state.twoFactorAuth,
    dataCollection: state.dataCollection,
    soundEnabled: state.soundEnabled,
    darkMode: state.darkMode,
    language: state.language,
    theme: state.theme,
  };
};
