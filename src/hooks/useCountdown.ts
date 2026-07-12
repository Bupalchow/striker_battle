import { useEffect, useState } from 'react';

export function useCountdown(endTimeMs: number | null) {
  const [secondsRemaining, setSecondsRemaining] = useState(0);

  useEffect(() => {
    if (!endTimeMs) {
      setSecondsRemaining(0);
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

  return secondsRemaining;
}