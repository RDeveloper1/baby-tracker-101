// src/context/ProfileContext.tsx
import React, { createContext, useState, useContext } from 'react';

interface Profile {
  id: string;
  name: string;
  dateOfBirth: string;
  picture?: string;
}

interface ProfileContextType {
  currentProfile: Profile;
  profiles: Profile[];
  setCurrentProfile: (profile: Profile) => void;
  addProfile: (profile: Profile) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profiles, setProfiles] = useState<Profile[]>([
    {
      id: '1',
      name: 'Baby Emma',
      dateOfBirth: '2023-12-25',
      picture: 'https://gravatar.com/avatar/1?d=identicon&f=y',
    },
    {
      id: '2',
      name: 'Baby Liam',
      dateOfBirth: '2024-01-15',
      picture: 'https://gravatar.com/avatar/2?d=identicon&f=y',
    },
  ]);

  const [currentProfile, setCurrentProfile] = useState(profiles[0]);

  const addProfile = (profile: Profile) => {
    setProfiles([...profiles, profile]);
  };

  return (
    <ProfileContext.Provider
      value={{ currentProfile, profiles, setCurrentProfile, addProfile }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (undefined === context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
