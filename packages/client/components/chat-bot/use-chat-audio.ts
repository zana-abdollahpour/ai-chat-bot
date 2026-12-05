import { useCallback, useRef, useEffect } from 'react';

import popSound from '/sounds/pop.mp3';
import notificationSound from '/sounds/notification.mp3';

export function useChatAudio() {
  const popAudio = useRef<HTMLAudioElement>(null);
  const notificationAudio = useRef<HTMLAudioElement>(null);

  if (popAudio.current === null) {
    popAudio.current = new Audio(popSound);
  }

  if (notificationAudio.current === null) {
    notificationAudio.current = new Audio(notificationSound);
  }

  useEffect(() => {
    return () => {
      [popAudio, notificationAudio].forEach((ref) => {
        if (ref.current) {
          ref.current.pause();
          ref.current.src = '';
        }
      });
    };
  }, []);

  const playPopSound = useCallback(() => {
    if (popAudio.current) {
      popAudio.current.volume = 0.2;
      popAudio.current.play().catch(() => {
        console.error('failed to play the pop sound');
      });
    }
  }, []);

  const playNotificationSound = useCallback(() => {
    if (notificationAudio.current) {
      notificationAudio.current.volume = 0.2;
      notificationAudio.current.play().catch(() => {
        console.error('failed to play the notification sound');
      });
    }
  }, []);

  return { playPopSound, playNotificationSound };
}
