// src/pages/Sleep.tsx
import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonDatetime,
  IonTextarea,
  IonChip,
  IonToggle,
  IonList,
  IonFab,
  IonFabButton,
} from '@ionic/react';
import {
  bedOutline,
  moonOutline,
  sunnyOutline,
  saveOutline,
  add,
} from 'ionicons/icons';
import Header from '../components/Header';
import { useProfile } from '../context/ProfileContext';
import './Sleep.css';

const Sleep: React.FC = () => {
  const { currentProfile } = useProfile();
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [sleepType, setSleepType] = useState('nap');
  const [location, setLocation] = useState('crib');
  const [asleep, setAsleep] = useState(false);
  const [notes, setNotes] = useState('');

  const sleepLocations = [
    { value: 'crib', label: 'Crib' },
    { value: 'bassinet', label: 'Bassinet' },
    { value: 'bed', label: "Parent's Bed" },
    { value: 'stroller', label: 'Stroller' },
    { value: 'car', label: 'Car Seat' },
  ];

  const calculateDuration = () => {
    if (startTime && endTime) {
      const start = new Date(startTime);
      const end = new Date(endTime);
      const diff = end.getTime() - start.getTime();
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m`;
    }
    return '';
  };

  const handleSave = () => {
    // Add save logic here
    console.log('Saving sleep session...');
  };

  return (
    <IonPage>
      <Header title="Sleep Tracker" />
      <IonContent className="ion-padding">
        <IonCard className="sleep-card">
          <IonCardContent>
            <IonSegment
              value={sleepType}
              onIonChange={(e) => setSleepType(e.detail.value!)}
            >
              <IonSegmentButton value="nap">
                <IonIcon icon={sunnyOutline} />
                <IonLabel>Nap</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="night">
                <IonIcon icon={moonOutline} />
                <IonLabel>Night Sleep</IonLabel>
              </IonSegmentButton>
            </IonSegment>

            <IonList className="sleep-form">
              <IonItem>
                <IonLabel position="stacked">Start Time</IonLabel>
                <IonDatetime
                  value={startTime}
                  onIonChange={(e) => setStartTime(e.detail.value!)}
                  displayFormat="MMM DD, YYYY HH:mm"
                />
              </IonItem>

              {!asleep && (
                <IonItem>
                  <IonLabel position="stacked">End Time</IonLabel>
                  <IonDatetime
                    value={endTime}
                    onIonChange={(e) => setEndTime(e.detail.value!)}
                    displayFormat="MMM DD, YYYY HH:mm"
                  />
                </IonItem>
              )}

              <IonItem>
                <IonLabel>Currently Sleeping</IonLabel>
                <IonToggle
                  checked={asleep}
                  onIonChange={(e) => setAsleep(e.detail.checked)}
                />
              </IonItem>

              {calculateDuration() && (
                <IonItem>
                  <IonLabel>Duration</IonLabel>
                  <IonChip color="primary">{calculateDuration()}</IonChip>
                </IonItem>
              )}

              <div className="location-chips">
                <IonLabel>Sleep Location</IonLabel>
                <div className="chips-container">
                  {sleepLocations.map((loc) => (
                    <IonChip
                      key={loc.value}
                      color={location === loc.value ? 'primary' : 'medium'}
                      onClick={() => setLocation(loc.value)}
                    >
                      <IonIcon icon={bedOutline} />
                      <IonLabel>{loc.label}</IonLabel>
                    </IonChip>
                  ))}
                </div>
              </div>

              <IonItem>
                <IonLabel position="stacked">Notes</IonLabel>
                <IonTextarea
                  value={notes}
                  onIonChange={(e) => setNotes(e.detail.value!)}
                  placeholder="Add any notes about sleep..."
                  rows={3}
                />
              </IonItem>
            </IonList>

            <IonButton expand="block" onClick={handleSave}>
              <IonIcon icon={saveOutline} slot="start" />
              Save Sleep Session
            </IonButton>
          </IonCardContent>
        </IonCard>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Sleep;
