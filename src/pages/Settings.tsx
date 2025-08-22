// src/pages/Settings.tsx
import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonButton,
  IonIcon,
  IonModal,
  IonInput,
  // IonDatetime,
  IonImg,
} from '@ionic/react';
import { addOutline, createOutline } from 'ionicons/icons';
import { useProfile } from '../context/ProfileContext';
import './Settings.css';
import Header from '../components/Header';

const Settings: React.FC = () => {
  const { profiles, addProfile } = useProfile();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProfile, setNewProfile] = useState({ name: '', dateOfBirth: '' });

  const handleAddProfile = () => {
    addProfile({
      id: Date.now().toString(),
      name: newProfile.name,
      dateOfBirth: newProfile.dateOfBirth,
      picture: `https://gravatar.com/avatar/${Date.now()}?d=identicon&f=y`,
    });
    setIsModalOpen(false);
    setNewProfile({ name: '', dateOfBirth: '' });
  };

  return (
    <IonPage>
      <Header title="Diaper Tracker" showProfilesAction={false} />

      <IonContent>
        <IonList>
          <IonItem>
            <IonLabel>
              <h2>Profiles</h2>
            </IonLabel>
            <IonButton
              slot="end"
              fill="clear"
              onClick={() => setIsModalOpen(true)}
            >
              <IonIcon icon={addOutline} />
            </IonButton>
          </IonItem>

          {profiles.map((profile) => (
            <IonItem key={profile.id}>
              <IonAvatar slot="start">
                <IonImg src={profile.picture} />
              </IonAvatar>
              <IonLabel>
                <h2>{profile.name}</h2>
                <p>
                  Born: {new Date(profile.dateOfBirth).toLocaleDateString()}
                </p>
              </IonLabel>
              <IonButton fill="clear" slot="end">
                <IonIcon icon={createOutline} />
              </IonButton>
            </IonItem>
          ))}
        </IonList>

        <IonModal
          isOpen={isModalOpen}
          onDidDismiss={() => setIsModalOpen(false)}
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>Add New Profile</IonTitle>
              <IonButton slot="end" onClick={() => setIsModalOpen(false)}>
                Close
              </IonButton>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem>
                <IonLabel position="stacked">Name</IonLabel>
                <IonInput
                  value={newProfile.name}
                  onIonChange={(e) =>
                    setNewProfile({ ...newProfile, name: e.detail.value! })
                  }
                />
              </IonItem>
              {/* <IonItem>
                <IonLabel position="stacked">Date of Birth</IonLabel>
                <IonDatetime
                  value={newProfile.dateOfBirth}
                  onIonChange={(e) =>
                    setNewProfile({
                      ...newProfile,
                      dateOfBirth: e.detail.value!,
                    })
                  }
                />
              </IonItem> */}
              <IonButton expand="block" onClick={handleAddProfile}>
                Add Profile
              </IonButton>
            </IonList>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Settings;
