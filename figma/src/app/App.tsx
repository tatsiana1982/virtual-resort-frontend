/* MARKER-MAKE-KIT-INVOKED */
import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppState, ScreenId, PurchasedItem } from './components/types';
import { ButlerSelectionScreen } from './components/ButlerSelectionScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { FlightScreen } from './components/FlightScreen';
import { ArrivalScreen } from './components/ArrivalScreen';
import { ResortHubScreen } from './components/ResortHubScreen';
import { RoomScreen } from './components/RoomScreen';
import { RestaurantScreen } from './components/RestaurantScreen';
import { FitnessScreen } from './components/FitnessScreen';
import { SpaScreen } from './components/SpaScreen';
import { PoolScreen } from './components/PoolScreen';
import { RoomServiceScreen } from './components/RoomServiceScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { GoodbyeScreen } from './components/GoodbyeScreen';
import { ButlerAssistant } from './components/ButlerAssistant';

const BUTLER_FREE_SCREENS: ScreenId[] = ['butler-selection', 'room', 'flight'];

const INITIAL_STATE: AppState = {
  currentScreen: 'butler-selection',
  butlerGender: null,
  guestName: '',
  selectedRoom: null,
  stayDuration: 5,
  checkInDate: '2025-08-15',
  userPhoto: null,
  purchasedItems: [],
  flightProgress: 0,
  currentRoomView: null,
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(INITIAL_STATE);

  const onNavigate = useCallback((screen: ScreenId) => {
    setAppState(prev => ({ ...prev, currentScreen: screen }));
  }, []);

  const onUpdateState = useCallback((updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  }, []);

  const onAddPurchase = useCallback((item: PurchasedItem) => {
    setAppState(prev => {
      if (prev.purchasedItems.some(i => i.id === item.id)) return prev;
      return { ...prev, purchasedItems: [...prev.purchasedItems, item] };
    });
  }, []);

  const screenProps = {
    state: appState,
    onNavigate,
    onUpdateState,
    onAddPurchase,
  };

  const renderScreen = () => {
    switch (appState.currentScreen) {
      case 'butler-selection': return <ButlerSelectionScreen {...screenProps} />;
      case 'welcome':          return <WelcomeScreen {...screenProps} />;
      case 'flight':           return <FlightScreen {...screenProps} />;
      case 'arrival':          return <ArrivalScreen {...screenProps} />;
      case 'resort-hub':       return <ResortHubScreen {...screenProps} />;
      case 'room':             return <RoomScreen {...screenProps} />;
      case 'restaurant':       return <RestaurantScreen {...screenProps} />;
      case 'fitness':          return <FitnessScreen {...screenProps} />;
      case 'spa':              return <SpaScreen {...screenProps} />;
      case 'pool':             return <PoolScreen {...screenProps} />;
      case 'room-service':     return <RoomServiceScreen {...screenProps} />;
      case 'checkout':         return <CheckoutScreen {...screenProps} />;
      case 'goodbye':          return <GoodbyeScreen {...screenProps} />;
      default:                 return <ButlerSelectionScreen {...screenProps} />;
    }
  };

  const showButler = !BUTLER_FREE_SCREENS.includes(appState.currentScreen) && appState.butlerGender !== null;

  return (
    <div
      className="size-full overflow-hidden"
      style={{
        fontFamily: 'DM Sans, sans-serif',
        background: '#060f1e',
      }}
    >
      {/* Journey progress indicator */}
      {appState.currentScreen !== 'butler-selection' && (
        <JourneyProgress currentScreen={appState.currentScreen} />
      )}

      {/* Screen transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={appState.currentScreen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="size-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Butler floating assistant */}
      {showButler && (
        <ButlerAssistant
          currentScreen={appState.currentScreen}
          butlerGender={appState.butlerGender}
          guestName={appState.guestName}
        />
      )}
    </div>
  );
}

const JOURNEY_STEPS: { id: ScreenId; label: string }[] = [
  { id: 'welcome', label: 'Book' },
  { id: 'flight', label: 'Fly' },
  { id: 'arrival', label: 'Arrive' },
  { id: 'resort-hub', label: 'Explore' },
  { id: 'checkout', label: 'Depart' },
];

function JourneyProgress({ currentScreen }: { currentScreen: ScreenId }) {
  const stepIndex = JOURNEY_STEPS.findIndex(s => s.id === currentScreen);
  const hubScreens: ScreenId[] = ['resort-hub', 'room', 'restaurant', 'fitness', 'spa', 'pool', 'room-service'];
  const effectiveIndex = hubScreens.includes(currentScreen) ? 3 : Math.max(0, stepIndex);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-center gap-1 px-4 py-2"
      style={{ background: 'rgba(6,15,30,0.6)', backdropFilter: 'blur(10px)' }}
    >
      {JOURNEY_STEPS.map((step, i) => {
        const isActive = i === effectiveIndex;
        const isDone = i < effectiveIndex;
        return (
          <div key={step.id} className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full transition-all"
              style={{
                background: isDone ? '#C9A84C' : isActive ? '#E8C878' : 'rgba(245,240,232,0.2)',
                boxShadow: isActive ? '0 0 8px rgba(201,168,76,0.8)' : 'none',
              }}
            />
            {i < JOURNEY_STEPS.length - 1 && (
              <div
                className="h-px transition-all"
                style={{
                  width: '20px',
                  background: isDone ? '#C9A84C' : 'rgba(245,240,232,0.1)',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
