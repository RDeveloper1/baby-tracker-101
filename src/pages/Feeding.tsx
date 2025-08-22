// src/pages/Feeding.tsx
import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonIcon,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonDatetime,
  IonInput,
  IonItem,
} from '@ionic/react';
import { fastFood, water } from 'ionicons/icons';
import './Feeding.css';
import Header from '../components/Header';

const Feeding: React.FC = () => {
  const [feedingType, setFeedingType] = useState<'breast' | 'bottle'>('breast');
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <IonPage>
      <Header
        title="Feeding Tracker"
        showSearch={false}
        showNotifications={true}
      />
      <IonContent className="ion-padding">
        <IonCard className="feeding-card">
          <IonCardHeader>
            <IonCardTitle>New Feeding Session</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonSegment
              value={feedingType}
              onIonChange={(e) =>
                setFeedingType(e.detail.value as 'breast' | 'bottle')
              }
            >
              <IonSegmentButton value="breast">
                <IonIcon icon={fastFood} />
                <IonLabel>Breast</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="bottle">
                <IonIcon icon={water} />
                <IonLabel>Bottle</IonLabel>
              </IonSegmentButton>
            </IonSegment>

            <IonItem>
              <IonLabel position="floating">Start Time</IonLabel>
              {/* <IonDatetime
                displayFormat="MMM DD, YYYY HH:mm"
                placeholder="Select Date"
                value={startTime}
                onIonChange={(e) => setStartTime(e.detail.value!)}
              /> */}
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Duration (minutes)</IonLabel>
              <IonInput
                type="number"
                value={duration}
                onIonChange={(e) => setDuration(e.detail.value!)}
              />
            </IonItem>

            {feedingType === 'bottle' && (
              <IonItem>
                <IonLabel position="floating">Amount (ml)</IonLabel>
                <IonInput
                  type="number"
                  value={amount}
                  onIonChange={(e) => setAmount(e.detail.value!)}
                />
              </IonItem>
            )}

            <IonButton expand="block" className="save-button">
              Save Feeding Session
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Feeding;
