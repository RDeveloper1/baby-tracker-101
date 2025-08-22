// src/components/Header.tsx
import React from 'react';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonItem,
  isPlatform,
} from '@ionic/react';
import { notifications, search } from 'ionicons/icons';
import ProfileSwitcher from './ProfileSwitcher';
import './Header.css';

interface HeaderProps {
  title: string;
  showSearch?: boolean;
  showNotifications?: boolean;
  showProfilesAction?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showSearch = false,
  showNotifications = true,
  showProfilesAction = true,
}) => {
  const [showSearchbar, setShowSearchbar] = React.useState(false);

  return (
    <IonHeader className={isPlatform('ios') ? 'ios modern-header' : 'md modern-header'}>
      <IonToolbar>
        <div className="header-content">
          {!showSearchbar && (
            <>
            
              <div className="title-container">
                <IonTitle className="modern-title">{title}</IonTitle>
              </div>

              <div className="header-actions">
                {showSearch && (
                  <IonButton
                    fill="clear"
                    className="action-button"
                    onClick={() => setShowSearchbar(true)}
                  >
                    <IonIcon icon={search} />
                  </IonButton>
                )}

                {showNotifications && (
                  <IonButton fill="clear" className="action-button">
                    <IonIcon icon={notifications} />
                    <span className="notification-badge">2</span>
                  </IonButton>
                )}

                {showProfilesAction && <ProfileSwitcher />}
              </div>
            </>
          )}

          {showSearchbar && (
            <IonSearchbar
              showCancelButton="always"
              onIonCancel={() => setShowSearchbar(false)}
              className="modern-searchbar"
              placeholder="Search..."
            />
          )}
        </div>
      </IonToolbar>
    </IonHeader>
  );
};

export default Header;
