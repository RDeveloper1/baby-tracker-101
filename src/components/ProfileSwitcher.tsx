// src/components/ProfileSwitcher.tsx
import React, { useState } from 'react';
import {
  IonButton,
  IonIcon,
  IonPopover,
  IonList,
  IonItem,
  IonLabel,
  IonContent,
} from '@ionic/react';
import { settings, addCircleOutline } from 'ionicons/icons';
import { useProfile } from '../context/ProfileContext';
import './ProfileSwitcher.css';

const ProfileCircle: React.FC<{
  name: string;
  color: string;
  isActive?: boolean;
}> = ({ name, color, isActive }) => {
  // Get initials from name
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`profile-circle ${isActive ? 'active' : ''}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
};

const ProfileSwitcher: React.FC = () => {
  const [popoverState, setShowPopover] = useState({
    showPopover: false,
    event: undefined,
  });
  const { currentProfile, profiles, setCurrentProfile } = useProfile();

  return (
    <>
      <IonButton
        fill="clear"
        className="profile-button"
        onClick={(e: any) => {
          e.persist();
          setShowPopover({ showPopover: true, event: e });
        }}
      >
        <ProfileCircle
          name={currentProfile.name}
          color={currentProfile.color}
          isActive={true}
        />
      </IonButton>

      <IonPopover
        isOpen={popoverState.showPopover}
        event={popoverState.event}
        onDidDismiss={() =>
          setShowPopover({ showPopover: false, event: undefined })
        }
        className="profile-popover"
      >
        <IonContent>
          <div className="profile-grid">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className={`profile-item ${
                  profile.id === currentProfile.id ? 'active' : ''
                }`}
                onClick={() => {
                  setCurrentProfile(profile);
                  setShowPopover({ showPopover: false, event: undefined });
                }}
              >
                <ProfileCircle
                  name={profile.name}
                  color={profile.color}
                  isActive={profile.id === currentProfile.id}
                />
                <small>{profile.name}</small>
              </div>
            ))}

            <div
              className="profile-item add-profile"
              onClick={() => {
                setShowPopover({ showPopover: false, event: undefined });
                window.location.href = '/settings';
              }}
            >
              <div className="profile-circle add">
                <IonIcon icon={addCircleOutline} />
              </div>
              <small>Add</small>
            </div>
          </div>

          {/* <IonItem
            lines="none"
            button
            detail
            routerLink="/settings"
            onClick={() =>
              setShowPopover({ showPopover: false, event: undefined })
            }
            className="settings-link"
          >
            <IonIcon icon={settings} slot="start" />
            <IonLabel>Settings</IonLabel>
          </IonItem> */}
        </IonContent>
      </IonPopover>
    </>
  );
};

export default ProfileSwitcher;
