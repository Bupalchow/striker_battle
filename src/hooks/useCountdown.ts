import { useEffect, useState } from 'react';

export function useCountdown(endTimeMs: number | null) {
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    endTimeMs ? Math.max(0, Math.ceil((endTimeMs - Date.now()) / 1000)) : 0
  );

  useEffect(() => {
    if (!endTimeMs) {
      return;
    }

    const update = () => {
      const remaining = Math.max(0, Math.ceil((endTimeMs - Date.now()) / 1000));
      setSecondsRemaining(remaining);
    };

    update();
    const timerId = window.setInterval(update, 250);

    return () => window.clearInterval(timerId);
  }, [endTimeMs]);

  return endTimeMs ? secondsRemaining : 0;
}