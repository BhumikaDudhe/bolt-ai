'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sphere, Capsule } from '@react-three/drei';
import * as THREE from 'three';
import { robotThemes } from './expressions';
import { breathe, idleHeadTilt, blink, waveArm, happyBounce, mentorNod, armSway } from './animations';

/**
 * BoltRobot -- procedural stand-in for /public/assets/bolt-robot.glb.
 * Swap this component's internals for a <primitive object={gltf.scene} />
 * later without touching any page that renders <Robot animation="..." />.
 */
export default function BoltRobot({ animation = 'idle', theme = 'light', scale = 1 }) {
  const colors = robotThemes[theme] || robotThemes.light;

  const group = useRef();
  const head = useRef();
  const body = useRef();
  const armL = useRef();
  const armR = useRef();
  const eyeL = useRef();
  const eyeR = useRef();
  const antennaL = useRef();
  const antennaR = useRef();

  const startTime = useRef(null);

  useFrame((state) => {
    if (startTime.current === null) startTime.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime;
    const localT = t - startTime.current;

    // Breathing: whole body gently rises/falls.
    const breatheY = breathe(t);
    if (body.current) body.current.position.y = breatheY;
    if (group.current) group.current.position.y = breatheY * 0.4;

    // Idle head motion (always present, very subtle).
    const tilt = idleHeadTilt(t);
    if (head.current) {
      head.current.rotation.x = tilt.x * 0.5;
      head.current.rotation.z = tilt.z;
      head.current.rotation.y = tilt.y * 0.4;
    }

    // Blink.
    const blinkScale = blink(t);
    if (eyeL.current) eyeL.current.scale.y = blinkScale;
    if (eyeR.current) eyeR.current.scale.y = blinkScale;

    // Base gentle arm sway so the robot never looks frozen.
    if (armL.current) armL.current.rotation.z = 0.35 + armSway(t, 0);
    if (armR.current) armR.current.rotation.z = -0.35 - armSway(t, Math.PI);

    if (animation === 'wave') {
      const { raise, wave } = waveArm(localT % 5.5, 0.4);
      if (armR.current) {
        armR.current.rotation.z = -0.35 - raise * 1.9;
        armR.current.rotation.x = wave;
      }
      if (head.current) head.current.rotation.y += Math.sin(t * 2) * 0.02;
    }

    if (animation === 'happy') {
      const bounce = happyBounce(t);
      if (group.current) group.current.position.y += bounce;
      if (armL.current) armL.current.rotation.z = 0.35 + armSway(t, 0) - bounce * 1.4;
      if (armR.current) armR.current.rotation.z = -0.35 - armSway(t, Math.PI) + bounce * 1.4;
    }

    if (animation === 'mentor') {
      const nod = mentorNod(t);
      if (head.current) head.current.rotation.x += nod;
      if (armL.current) armL.current.rotation.z = 0.35 + armSway(t, 0) - Math.abs(nod) * 0.6;
    }
  });

  return (
    <group ref={group} scale={scale}>
      {/* Body */}
      <group ref={body} position={[0, -0.95, 0]}>
        <RoundedBox args={[1.15, 1.05, 0.95]} radius={0.42} smoothness={6} position={[0, 0, 0]}>
          <meshStandardMaterial color={colors.body} roughness={0.35} metalness={0.15} />
        </RoundedBox>
        {/* chest light */}
        <Sphere args={[0.11, 24, 24]} position={[0, 0.05, 0.5]}>
          <meshStandardMaterial
            color={colors.joint}
            emissive={colors.joint}
            emissiveIntensity={1.4}
            roughness={0.3}
          />
        </Sphere>

        {/* Legs / feet */}
        <RoundedBox args={[0.42, 0.4, 0.42]} radius={0.16} smoothness={4} position={[-0.32, -0.72, 0.05]}>
          <meshStandardMaterial color={colors.body} roughness={0.4} metalness={0.1} />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.4, 0.42]} radius={0.16} smoothness={4} position={[0.32, -0.72, 0.05]}>
          <meshStandardMaterial color={colors.body} roughness={0.4} metalness={0.1} />
        </RoundedBox>

        {/* Arms */}
        <group ref={armL} position={[-0.68, 0.28, 0]}>
          <Capsule args={[0.14, 0.42, 6, 12]} rotation={[0, 0, Math.PI / 2]} position={[-0.18, -0.1, 0]}>
            <meshStandardMaterial color={colors.body} roughness={0.4} metalness={0.1} />
          </Capsule>
          <Sphere args={[0.17, 20, 20]} position={[-0.42, -0.2, 0]}>
            <meshStandardMaterial color={colors.body} roughness={0.35} metalness={0.15} />
          </Sphere>
        </group>
        <group ref={armR} position={[0.68, 0.28, 0]}>
          <Capsule args={[0.14, 0.42, 6, 12]} rotation={[0, 0, -Math.PI / 2]} position={[0.18, -0.1, 0]}>
            <meshStandardMaterial color={colors.body} roughness={0.4} metalness={0.1} />
          </Capsule>
          <Sphere args={[0.17, 20, 20]} position={[0.42, -0.2, 0]}>
            <meshStandardMaterial color={colors.body} roughness={0.35} metalness={0.15} />
          </Sphere>
        </group>
      </group>

      {/* Head */}
      <group ref={head} position={[0, 0.15, 0]}>
        <RoundedBox args={[1.05, 0.95, 0.85]} radius={0.4} smoothness={6}>
          <meshStandardMaterial color={colors.body} roughness={0.35} metalness={0.15} />
        </RoundedBox>

        {/* Face plate */}
        <RoundedBox args={[0.78, 0.6, 0.12]} radius={0.26} smoothness={6} position={[0, -0.02, 0.42]}>
          <meshStandardMaterial color={colors.face} roughness={0.5} metalness={0.2} />
        </RoundedBox>

        {/* Eyes */}
        <group ref={eyeL} position={[-0.19, 0.02, 0.49]}>
          <Capsule args={[0.06, 0.05, 4, 8]} rotation={[0, 0, Math.PI / 2]}>
            <meshStandardMaterial
              color={colors.faceGlow}
              emissive={colors.faceGlow}
              emissiveIntensity={2}
            />
          </Capsule>
        </group>
        <group ref={eyeR} position={[0.19, 0.02, 0.49]}>
          <Capsule args={[0.06, 0.05, 4, 8]} rotation={[0, 0, Math.PI / 2]}>
            <meshStandardMaterial
              color={colors.faceGlow}
              emissive={colors.faceGlow}
              emissiveIntensity={2}
            />
          </Capsule>
        </group>
        {/* Smile */}
        <mesh position={[0, -0.14, 0.49]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.09, 0.014, 8, 16, Math.PI]} />
          <meshStandardMaterial
            color={colors.faceGlow}
            emissive={colors.faceGlow}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Ears / side domes */}
        <Sphere args={[0.12, 20, 20]} position={[-0.56, -0.05, 0.05]}>
          <meshStandardMaterial color={colors.accentSoft} roughness={0.4} />
        </Sphere>
        <Sphere args={[0.12, 20, 20]} position={[0.56, -0.05, 0.05]}>
          <meshStandardMaterial color={colors.accentSoft} roughness={0.4} />
        </Sphere>

        {/* Antennae */}
        <group ref={antennaL} position={[-0.32, 0.52, 0]}>
          <Capsule args={[0.025, 0.32, 4, 8]}>
            <meshStandardMaterial color={colors.accent} roughness={0.4} />
          </Capsule>
          <Sphere args={[0.06, 16, 16]} position={[0, 0.2, 0]}>
            <meshStandardMaterial
              color={colors.faceGlow}
              emissive={colors.faceGlow}
              emissiveIntensity={1.5}
            />
          </Sphere>
        </group>
        <group ref={antennaR} position={[0.32, 0.52, 0]}>
          <Capsule args={[0.025, 0.32, 4, 8]}>
            <meshStandardMaterial color={colors.accent} roughness={0.4} />
          </Capsule>
          <Sphere args={[0.06, 16, 16]} position={[0, 0.2, 0]}>
            <meshStandardMaterial
              color={colors.faceGlow}
              emissive={colors.faceGlow}
              emissiveIntensity={1.5}
            />
          </Sphere>
        </group>
      </group>
    </group>
  );
}
