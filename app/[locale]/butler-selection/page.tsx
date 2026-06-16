import { JourneyShell } from '@/components/layout/JourneyShell';
import { ButlerSelectionScreen } from '@/components/screens/ButlerSelectionScreen';

export default function Page() {
  return (
    <JourneyShell screen="butler-selection">
      <ButlerSelectionScreen />
    </JourneyShell>
  );
}
