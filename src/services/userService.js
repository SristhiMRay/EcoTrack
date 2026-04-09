import { supabase } from '../utils/supabaseClient';

// Create or update user profile in database
export const createOrUpdateUser = async (userId, email, fullName = null, avatarUrl = null) => {
  try {
    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId)
      .single();

    if (existingUser) {
      // Update existing user
      const { data, error } = await supabase
        .from('users')
        .update({
          email,
          full_name: fullName || existingUser.full_name,
          avatar_url: avatarUrl || existingUser.avatar_url,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('Error updating user:', error);
        return null;
      }
      console.log('User updated:', data);
      return data;
    } else {
      // Create new user
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            id: userId,
            email,
            full_name: fullName || email.split('@')[0],
            avatar_url: avatarUrl,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Error creating user:', error);
        return null;
      }
      console.log('User created:', data);
      return data;
    }
  } catch (err) {
    console.error('Error in createOrUpdateUser:', err);
    return null;
  }
};

// Get user profile
export const getUserProfile = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Error fetching user profile:', error);
    }

    return data || null;
  } catch (err) {
    console.error('Error in getUserProfile:', err);
    return null;
  }
};

// Update user profile
export const updateUserProfile = async (userId, updates) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      return null;
    }
    return data;
  } catch (err) {
    console.error('Error in updateUserProfile:', err);
    return null;
  }
};
