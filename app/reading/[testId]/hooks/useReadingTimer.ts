import { useEffect, useRef, useState } from "react";

export function useReadingTimer(
  submitted: boolean,
  onTimeUp: () => void,
  paused = false
) {
  const [timeLeft, setTimeLeft] = useState(60 * 60);

  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (paused || submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          onTimeUpRef.current();
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [paused, submitted]);

  return timeLeft;
}