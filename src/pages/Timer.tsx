// src/pages/Timer.tsx
import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonLabel,
} from '@ionic/react';
import { play, pause, refresh } from 'ionicons/icons';
import Header from '../components/Header';
import './Timer.css';

const Timer: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTime(0);
    setIsRunning(false);
  };

  return (
    <IonPage>
      <Header title="Timer" />
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent className="timer-content">
            <div className="timer-display">
              {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
            </div>
            <div className="timer-controls">
              <IonButton onClick={toggleTimer}>
                <IonIcon icon={isRunning ? pause : play} />
                <IonLabel>{isRunning ? 'Pause' : 'Start'}</IonLabel>
              </IonButton>
              <IonButton onClick={resetTimer}>
                <IonIcon icon={refresh} />
                <IonLabel>Reset</IonLabel>
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Timer;
