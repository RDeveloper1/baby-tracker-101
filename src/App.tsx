// src/App.tsx
import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  isPlatform,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import {
  homeOutline,
  restaurantOutline,
  bedOutline,
  waterOutline,
  settingsOutline,
  chatboxOutline,
} from 'ionicons/icons';

// Import all pages
import Home from './pages/Home';
import Feeding from './pages/Feeding';
import Sleep from './pages/Sleep';
import Bathroom from './pages/Bathroom';
import Settings from './pages/Settings';
import Timer from './pages/Timer'; // New timer page
import Chat from './pages/Chat'; // New timer page

// Import context
import { ProfileProvider } from './context/ProfileContext';

// Import styles
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';


// Initialize Ionic with platform detection
setupIonicReact({
  mode: isPlatform('ios') ? 'ios' : 'md'
});

const App: React.FC = () => (
  <ProfileProvider>
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/">
              <Redirect to="/home" />
            </Route>

            <Route exact path="/home">
              <Home />
            </Route>

            <Route exact path="/feeding">
              <Feeding />
            </Route>

            <Route exact path="/sleep">
              <Sleep />
            </Route>

            <Route exact path="/bathroom">
              <Bathroom />
            </Route>

            <Route exact path="/timer">
              <Timer />
            </Route>

            <Route exact path="/settings">
              <Settings />
            </Route>

            <Route exact path="/chat">
              <Chat />
            </Route>

            {/* Catch all redirect */}
            <Route>
              <Redirect to="/home" />
            </Route>
          </IonRouterOutlet>

          <IonTabBar slot="bottom" className={isPlatform('ios') ? 'ios' : 'md'}>
            <IonTabButton tab="home" href="/home">
              <IonIcon icon={homeOutline} />
              <IonLabel>Home</IonLabel>
            </IonTabButton>

            <IonTabButton tab="feeding" href="/feeding">
              <IonIcon icon={restaurantOutline} />
              <IonLabel>Feeding</IonLabel>
            </IonTabButton>

            <IonTabButton tab="sleep" href="/sleep">
              <IonIcon icon={bedOutline} />
              <IonLabel>Sleep</IonLabel>
            </IonTabButton>

            <IonTabButton tab="bathroom" href="/bathroom">
              <IonIcon icon={waterOutline} />
              <IonLabel>Bathroom</IonLabel>
            </IonTabButton>

            <IonTabButton tab="chat" href="/chat">
              <IonIcon icon={chatboxOutline} />
              <IonLabel>Ask AI</IonLabel>
            </IonTabButton>

            <IonTabButton tab="settings" href="/settings">
              <IonIcon icon={settingsOutline} />
              <IonLabel>Settings</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  </ProfileProvider>
);

export default App;
