import { JourneyShell } from '@/components/layout/JourneyShell';
import { GoodbyeScreen } from '@/components/screens/GoodbyeScreen';

export default function Page() {
  return (
    <JourneyShell screen="goodbye">
      <GoodbyeScreen />
    </JourneyShell>
  );
}
