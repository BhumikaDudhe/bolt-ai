'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import styles from './Robot.module.css';

const RobotScene = dynamic(() => import('./RobotScene'), { ssr: false });

export default function Robot({ animation = 'idle', scale = 1, style, speech, cameraZ }) {
  const [showSpeech, setShowSpeech] = useState(false);

  useEffect(() => {
    if (!speech) return;
    const showTimer = setTimeout(() => setShowSpeech(true), 500);
    const hideTimer = setTimeout(() => setShowSpeech(false), 4200);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [speech]);

  return (
    <div className={styles.wrapper} style={style}>
      {speech && (
        <div className={`${styles.bubble} ${showSpeech ? styles.bubbleVisible : ''}`}>{speech}</div>
      )}
      <RobotScene animation={animation} scale={scale} cameraZ={cameraZ} />
    </div>
  );
}
