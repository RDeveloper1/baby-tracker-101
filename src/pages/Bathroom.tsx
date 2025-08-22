// src/pages/Bathroom.tsx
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
  IonChip,
  IonTextarea,
  IonList,
  IonDatetime,
  IonFab,
  IonFabButton,
  IonBadge,
} from '@ionic/react';
import { water, saveOutline, add, colorPaletteOutline } from 'ionicons/icons';
import Header from '../components/Header';
import { useProfile } from '../context/ProfileContext';
import './Bathroom.css';

const Bathroom: React.FC = () => {
  const { currentProfile } = useProfile();
  const [time, setTime] = useState('');
  const [type, setType] = useState<string[]>([]);
  const [consistency, setConsistency] = useState('');
  const [color, setColor] = useState('');
  const [notes, setNotes] = useState('');

  const diaperTypes = [
    { value: 'wet', label: 'Wet' },
    { value: 'dirty', label: 'Dirty' },
    { value: 'both', label: 'Both' },
  ];

  const consistencyTypes = [
    { value: 'normal', label: 'Normal' },
    { value: 'loose', label: 'Loose' },
    { value: 'solid', label: 'Solid' },
  ];

  const colorOptions = [
    { value: 'yellow', label: 'Yellow', color: '#FFD700' },
    { value: 'green', label: 'Green', color: '#90EE90' },
    { value: 'brown', label: 'Brown', color: '#8B4513' },
  ];

  const handleSave = () => {
    // Add save logic here
    console.log('Saving diaper change...');
  };

  return (
    <IonPage>
      <Header title="Diaper Tracker" />
      <IonContent className="ion-padding">
        <IonCard className="diaper-card">
          <IonCardContent>
            <IonList className="diaper-form">
              <IonItem>
                <IonLabel position="stacked">Time</IonLabel>
                <IonDatetime
                  value={time}
                  onIonChange={(e) => setTime(e.detail.value!)}
                  displayFormat="MMM DD, YYYY HH:mm"
                />
              </IonItem>

              <div className="type-chips">
                <IonLabel>Diaper Type</IonLabel>
                <div className="chips-container">
                  {diaperTypes.map((diaperType) => (
                    <IonChip
                      key={diaperType.value}
                      color={
                        type.includes(diaperType.value) ? 'primary' : 'medium'
                      }
                      onClick={() => {
                        if (type.includes(diaperType.value)) {
                          setType(type.filter((t) => t !== diaperType.value));
                        } else {
                          setType([...type, diaperType.value]);
                        }
                      }}
                    >
                      <IonIcon icon={water} />
                      <IonLabel>{diaperType.label}</IonLabel>
                    </IonChip>
                  ))}
                </div>
              </div>

              {(type.includes('dirty') || type.includes('both')) && (
                <>
                  <div className="consistency-chips">
                    <IonLabel>Consistency</IonLabel>
                    <div className="chips-container">
                      {consistencyTypes.map((cons) => (
                        <IonChip
                          key={cons.value}
                          color={
                            consistency === cons.value ? 'primary' : 'medium'
                          }
                          onClick={() => setConsistency(cons.value)}
                        >
                          <IonLabel>{cons.label}</IonLabel>
                        </IonChip>
                      ))}
                    </div>
                  </div>

                  <div className="color-chips">
                    <IonLabel>Color</IonLabel>
                    <div className="chips-container">
                      {colorOptions.map((col) => (
                        <IonChip
                          key={col.value}
                          className="color-chip"
                          color={color === col.value ? 'primary' : 'medium'}
                          onClick={() => setColor(col.value)}
                        >
                          <IonIcon icon={colorPaletteOutline} />
                          <IonLabel>{col.label}</IonLabel>
                          <div
                            className="color-preview"
                            style={{ backgroundColor: col.color }}
                          />
                        </IonChip>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <IonItem>
                <IonLabel position="stacked">Notes</IonLabel>
                <IonTextarea
                  value={notes}
                  onIonChange={(e) => setNotes(e.detail.value!)}
                  placeholder="Add any notes about diaper change..."
                  rows={3}
                />
              </IonItem>
            </IonList>

            <IonButton expand="block" onClick={handleSave}>
              <IonIcon icon={saveOutline} slot="start" />
              Save Diaper Change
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

export default Bathroom;
