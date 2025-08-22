// src/pages/Home.tsx
import React from 'react';
import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonText,
  IonButton,
} from '@ionic/react';
import {
  fastFood,
  bed,
  water,
  timeOutline,
  chatboxOutline,
  medkitOutline,
  notificationsOutline,
  ellipsisHorizontal,
} from 'ionicons/icons';
import Header from '../components/Header';
import { useProfile } from '../context/ProfileContext';
import './Home.css';

const Home: React.FC = () => {
  const { currentProfile } = useProfile();

  return (
    <IonPage>
      <Header title={`Hi, ${currentProfile.name}`} />
      <IonContent className="ion-padding">
        {/* Summary Cards */}
        <IonGrid>
          <IonRow>
            <IonCol size="6">
              <IonCard className="summary-card feeding" routerLink="/feeding">
                <IonCardContent>
                  <div className="card-content">
                    <IonIcon icon={fastFood} className="card-icon" />
                    <h2>Last Feeding</h2>
                    <p className="time-text">2 hours ago</p>
                    <IonText color="medium" className="small-text">
                      Next due in 1h
                    </IonText>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="6">
              <IonCard className="summary-card sleep" routerLink="/sleep">
                <IonCardContent>
                  <div className="card-content">
                    <IonIcon icon={bed} className="card-icon" />
                    <h2>Last Sleep</h2>
                    <p className="time-text">1 hour ago</p>
                    <IonText color="medium" className="small-text">
                      2h duration
                    </IonText>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
          <IonRow>
            <IonCol size="6">
              <IonCard className="summary-card diaper" routerLink="/bathroom">
                <IonCardContent>
                  <div className="card-content">
                    <IonIcon icon={water} className="card-icon" />
                    <h2>Last Diaper</h2>
                    <p className="time-text">30 mins ago</p>
                    <IonText color="medium" className="small-text">
                      6 today
                    </IonText>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="6">
              <IonCard className="summary-card chat" routerLink="/chat">
                <IonCardContent>
                  <div className="card-content">
                    <IonIcon icon={chatboxOutline} className="card-icon" />
                    <h2>Ask AI</h2>
                    <p className="feature-text">Get Help</p>
                    <IonText color="medium" className="small-text">
                      Quick answers
                    </IonText>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Today's Schedule/Reminders Section */}
        <IonCard className="schedule-card">
          <IonCardContent>
            <div className="schedule-header">
              <h2>Today's Schedule</h2>
              <IonButton fill="clear" size="small">
                <IonIcon icon={ellipsisHorizontal} />
              </IonButton>
            </div>

            <div className="schedule-items">
              {/* Feeding Reminder */}
              <div className="schedule-item">
                <div className="schedule-icon feeding-icon">
                  <IonIcon icon={fastFood} />
                </div>
                <div className="schedule-details">
                  <h3>Next Feeding</h3>
                  <p>Due in 30 minutes</p>
                </div>
                <IonButton fill="clear" className="reminder-button">
                  <IonIcon icon={notificationsOutline} />
                </IonButton>
              </div>

              {/* Nap Reminder */}
              <div className="schedule-item">
                <div className="schedule-icon sleep-icon">
                  <IonIcon icon={bed} />
                </div>
                <div className="schedule-details">
                  <h3>Nap Time</h3>
                  <p>Scheduled for 2:30 PM</p>
                </div>
                <IonButton fill="clear" className="reminder-button">
                  <IonIcon icon={notificationsOutline} />
                </IonButton>
              </div>

              {/* Doctor Appointment */}
              <div className="schedule-item">
                <div className="schedule-icon appointment-icon">
                  <IonIcon icon={medkitOutline} />
                </div>
                <div className="schedule-details">
                  <h3>Doctor's Visit</h3>
                  <p>Tomorrow at 10:00 AM</p>
                </div>
                <IonButton fill="clear" className="reminder-button">
                  <IonIcon icon={notificationsOutline} />
                </IonButton>
              </div>
            </div>

            {/* Add Reminder Button */}
            <IonButton
              expand="block"
              className="add-reminder-button"
              fill="clear"
            >
              + Add Reminder
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
