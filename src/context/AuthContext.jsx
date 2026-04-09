import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import { createOrUpdateUser } from '../services/userService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          await createOrUpdateUser(session.user.id, session.user.email);
          
          // Load disposal history from database
          const { data: historyData, error: historyError } = await supabase
            .from('disposal_history')
            .select('*')
            .eq('user_id', session.user.id)
            .order('date_disposed', { ascending: false });

          let formattedHistory = [];
          if (!historyError && historyData) {
            formattedHistory = historyData.map(record => ({
              date: new Date(record.date_disposed).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              }),
              type: record.waste_type,
              binId: record.bin_id,
              timestamp: record.date_disposed,
            }));
          }

          setUser({
            id: session.user.id,
            email: session.user.email,
            name: session.user.email.split('@')[0],
            history: formattedHistory,
          });
        }
      } catch (error) {
        console.error('Auth error:', error);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password, rememberMe = false) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      throw new Error(error.message);
    }
    if (data?.user) {
      try {
        await createOrUpdateUser(data.user.id, data.user.email);
        
        // Load disposal history from database
        const { data: historyData, error: historyError } = await supabase
          .from('disposal_history')
          .select('*')
          .eq('user_id', data.user.id)
          .order('date_disposed', { ascending: false });

        let formattedHistory = [];
        if (!historyError && historyData) {
          formattedHistory = historyData.map(record => ({
            date: new Date(record.date_disposed).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            }),
            type: record.waste_type,
            binId: record.bin_id,
            timestamp: record.date_disposed,
          }));
        }

        setUser({ 
          id: data.user.id, 
          email: data.user.email, 
          name: email.split('@')[0],
          history: formattedHistory,
        });
        if (rememberMe) {
          localStorage.setItem('ecotracks_remembered_email', email);
        }
        return data;
      } catch (err) {
        console.error('Error during login:', err);
        throw err;
      }
    }
  };

  const signup = async (email, password, confirmPassword) => {
    if (password !== confirmPassword) throw new Error('Passwords do not match');
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    if (data?.user) {
      try {
        await createOrUpdateUser(data.user.id, data.user.email);
        setUser({ 
          id: data.user.id, 
          email: data.user.email, 
          name: email.split('@')[0],
          history: [],
        });
        return data;
      } catch (err) {
        console.error('Error during signup:', err);
        throw err;
      }
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const addToHistory = (wasteType, location, binId) => {
    console.log('📝 addToHistory called with:', { wasteType, location, binId, userId: user?.id });
    
    if (!user || !user.id) {
      console.warn('⚠️ No user found, cannot add to history');
      return;
    }
    
    try {
      const userId = user.id; // Capture user ID to avoid closure issues
      console.log('✅ User ID captured:', userId);
      
      const newEntry = {
        date: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          year: 'numeric'
        }),
        type: wasteType,
        binId: binId,
        timestamp: new Date().toISOString(),
      };
      
      setUser(prevUser => ({
        ...prevUser,
        history: [newEntry, ...(prevUser.history || [])],
      }));
      
      console.log('💾 Calling saveDisposalToDB...');
      // Save to database using captured userId (location not in table)
      saveDisposalToDB(userId, wasteType, binId);
    } catch (err) {
      console.error('❌ Error in addToHistory:', err);
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAuthenticated, addToHistory }}>
      {children}
    </AuthContext.Provider>
  );
};

// Helper function to save disposal to database
async function saveDisposalToDB(userId, wasteType, binId) {
  try {
    console.log('Attempting to save disposal:', { userId, wasteType, binId });
    
    const { data, error } = await supabase
      .from('disposal_history')
      .insert([{
        user_id: userId,
        waste_type: wasteType,
        bin_id: binId,
        date_disposed: new Date().toISOString(),
      }])
      .select();

    if (error) {
      console.error('❌ Database error saving disposal:', error.message, error.details);
      console.error('Error code:', error.code);
    } else {
      console.log('✅ Disposal saved successfully:', data);
    }
  } catch (err) {
    console.error('❌ Error saving disposal:', err);
  }
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
