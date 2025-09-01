import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Medicine3D } from './Medicine3D';

function Scene3DComponent({ 
  children, 
  enableControls = true, 
  className = "w-full h-full",
  cameraPosition = [0, 0, 5]
}) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: cameraPosition, fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Environment preset="studio" />
          {children || <Medicine3D />}
          {enableControls && (
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}

// Memoize the component to prevent unnecessary re-renders
export const Scene3D = React.memo(Scene3DComponent);