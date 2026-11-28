import { useCallback, useState } from 'react';

const INTRO_KEY = 'introSeen';

export default function useIntroSeen() {
  const [seen, setSeen] = useState(() => window.sessionStorage.getItem(INTRO_KEY) === 'true');
  const markSeen = useCallback(() => {
    window.sessionStorage.setItem(INTRO_KEY, 'true');
    setSeen(true);
  }, []);
  return [seen, markSeen];
}
