import React, {createContext, useContext} from 'react';
import useProfile from '../hooks/useProfile';

// Create the context
const ProfileContext = createContext(null);

// Provider component that wraps the profile and shares state
export const ProfileProvider = ({children}) => {
  const profileHook = useProfile();

  return (
    <ProfileContext.Provider value={profileHook}>
      {children}
    </ProfileContext.Provider>
  );
};

// Custom hook to use the profile context
export const useProfileContext = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfileContext must be used within a ProfileProvider');
  }
  return context;
};

export default ProfileContext;

