// src/pages/Chat.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonChip,
} from '@ionic/react';
import { sendSharp, helpCircleOutline } from 'ionicons/icons';
import './Chat.css';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! I'm your baby care assistant. You can ask me anything about newborn care, feeding, sleep, or common concerns.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const contentRef = useRef<HTMLIonContentElement | null>(null);

  // Quick questions suggestions
  const quickQuestions = [
    'How often should I feed my newborn?',
    "What's normal newborn sleep pattern?",
    'Common diaper rash remedies?',
    'Signs of healthy baby growth',
    'When to call the doctor?',
  ];

  // Simulate AI response
  const getAIResponse = async (question: string): Promise<string> => {
    // Here you would typically make an API call to your AI service
    // For now, we'll use some preset responses
    const responses: { [key: string]: string } = {
      'how often should i feed my newborn':
        'Newborns typically need to be fed every 2-3 hours, or 8-12 times per day. Breastfed babies might feed more frequently than formula-fed babies. Watch for hunger cues like rooting, sucking on hands, or lip smacking.',

      "what's normal newborn sleep pattern":
        "Newborns sleep 14-17 hours per day in short periods of 2-4 hours. They don't yet know the difference between day and night. Expect frequent wakings for feeding. This pattern typically starts to regulate around 2-3 months.",

      'common diaper rash remedies':
        '1. Keep the area clean and dry\n2. Change diapers frequently\n3. Use diaper rash cream with zinc oxide\n4. Give baby some diaper-free time\n5. Avoid tight diapers\nConsult your doctor if the rash persists over 3 days.',

      'signs of healthy baby growth':
        'Healthy signs include: steady weight gain, alert periods, strong crying, good appetite, 6+ wet diapers daily, regular bowel movements, and meeting developmental milestones. Your pediatrician will track growth during check-ups.',

      'when to call the doctor':
        'Contact your doctor if you notice:\n- Fever (100.4°F/38°C or higher)\n- Poor feeding\n- Unusual irritability\n- Lethargy\n- Difficulty breathing\n- Fewer wet diapers than normal\n- Any significant changes in behavior',
    };

    // Default response for unknown questions
    const defaultResponse =
      "I'm sorry, I don't have specific information about that. Please consult with your pediatrician for medical advice. Would you like to know about feeding, sleep, or common newborn care instead?";

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return responses[question.toLowerCase()] || defaultResponse;
  };

  const handleSend = async () => {
    if (newMessage.trim()) {
      // Add user message
      const userMessage: Message = {
        text: newMessage,
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setNewMessage('');

      // Get and add AI response
      const response = await getAIResponse(newMessage);
      const botMessage: Message = {
        text: response,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    contentRef.current?.scrollToBottom(500);
  }, [messages]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Baby Care Assistant</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent ref={contentRef}>
        {/* Quick questions */}
        <div className="quick-questions">
          <IonLabel>Quick Questions:</IonLabel>
          <div className="questions-scroll">
            {quickQuestions.map((question, index) => (
              <IonChip
                key={index}
                onClick={() => setNewMessage(question)}
                color="primary"
              >
                <IonIcon icon={helpCircleOutline} />
                <IonLabel>{question}</IonLabel>
              </IonChip>
            ))}
          </div>
        </div>

        {/* Messages */}
        <IonList lines="none" className="chat-list">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message-wrapper ${
                message.sender === 'user' ? 'user-message' : 'bot-message'
              }`}
            >
              <IonCard className="message-card">
                <IonCardContent>
                  {message.text.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                  <span className="timestamp">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </IonCardContent>
              </IonCard>
            </div>
          ))}
        </IonList>
      </IonContent>

      {/* Input area */}
      <div className="input-area">
        <IonItem>
          <IonInput
            value={newMessage}
            placeholder="Type your question..."
            onIonChange={(e) => setNewMessage(e.detail.value || '')}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <IonButton slot="end" fill="clear" onClick={handleSend}>
            <IonIcon icon={sendSharp} />
          </IonButton>
        </IonItem>
      </div>
    </IonPage>
  );
};

export default Chat;
