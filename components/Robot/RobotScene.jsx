'use client';

import { Canvas } from '@react-three/fiber';
import { useTheme } from '@/context/ThemeContext';
import BoltRobot from './BoltRobot';
import { robotThemes } from './expressions';

export default function RobotScene({ animation = 'idle', scale = 1, style, cameraZ = 3.2 }) {
  const { theme } = useTheme();
  const colors = robotThemes[theme] || robotThemes.light;

  return (
    <div style={{ width: '100%', height: '100%', ...style }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.1, cameraZ], fov: 32 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.55 : 0.85} color={colors.ambient} />
        <directionalLight position={[2, 3, 4]} intensity={1.1} color={'#ffffff'} />
        <pointLight position={[-2, -1, 2]} intensity={0.5} color={colors.rimLight} />
        <BoltRobot animation={animation} theme={theme} scale={scale} />
      </Canvas>
    </div>
  );
}
