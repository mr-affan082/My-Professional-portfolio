import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls, Scroll, useProgress, AdaptiveDpr, Preload } from '@react-three/drei'
import Scene from './Scene.jsx'
import Overlay from './Overlay.jsx'
import { profile, keyframes } from './data.js'

function Loader() {
  const { progress, active } = useProgress()
  return (
    <div className={`loader ${active ? '' : 'done'}`}>
      <div className="bar">
        <i style={{ width: `${progress}%` }} />
      </div>
      <span>{Math.round(progress)}%</span>
    </div>
  )
}

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>{profile.name}</strong>
        <span>{profile.role}</span>
      </header>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 6], fov: 38 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={keyframes.length} damping={0.25}>
            <Scene />
            <Scroll html style={{ width: '100%' }}>
              <Overlay />
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Suspense>
        <AdaptiveDpr pixelated />
      </Canvas>

      <Loader />
    </>
  )
}
