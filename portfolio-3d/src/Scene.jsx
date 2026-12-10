import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, Environment, Lightformer, ContactShadows, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import Model from './Model.jsx'
import { keyframes } from './data.js'

const smooth = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

function sample(offset) {
  const n = keyframes.length - 1
  const x = Math.min(Math.max(offset, 0), 1) * n
  const i = Math.min(Math.floor(x), n - 1)
  const f = smooth(x - i)
  const a = keyframes[i]
  const b = keyframes[i + 1]
  return {
    pos: a.pos.map((v, k) => lerp(v, b.pos[k], f)),
    rotY: lerp(a.rotY, b.rotY, f),
    scale: lerp(a.scale, b.scale, f),
    cam: a.cam.map((v, k) => lerp(v, b.cam[k], f)),
  }
}

function Rig() {
  const modelRef = useRef()
  const scroll = useScroll()
  const look = useRef(new THREE.Vector3())

  useFrame((state, dt) => {
    const k = sample(scroll.offset)
    const m = modelRef.current
    if (!m) return
    const d = 1 - Math.pow(0.0025, dt) // frame-rate independent damping

    m.position.x = THREE.MathUtils.lerp(m.position.x, k.pos[0], d)
    m.position.y = THREE.MathUtils.lerp(m.position.y, k.pos[1], d)
    m.position.z = THREE.MathUtils.lerp(m.position.z, k.pos[2], d)
    m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, k.rotY + state.pointer.x * 0.35, d)
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, -state.pointer.y * 0.18, d)
    const s = THREE.MathUtils.lerp(m.scale.x, k.scale, d)
    m.scale.setScalar(s)

    // camera glides + subtle mouse parallax
    const cam = state.camera
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, k.cam[0] + state.pointer.x * 0.25, d)
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, k.cam[1] + state.pointer.y * 0.15, d)
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, k.cam[2], d)
    look.current.lerp(new THREE.Vector3(0, 0, 0), d)
    cam.lookAt(look.current)
  })

  return (
    <group ref={modelRef}>
      <Model />
    </group>
  )
}

export default function Scene() {
  return (
    <>
      <color attach="background" args={['#07070b']} />
      <fog attach="fog" args={['#07070b', 8, 16]} />

      <ambientLight intensity={0.9} />
      <directionalLight position={[0, 1.5, 6]} intensity={2.4} color="#ffffff" />
      <pointLight position={[0, 3, -3]} intensity={30} color="#9d8cff" />
      <directionalLight position={[4, 6, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 1, -2]} intensity={14} color="#6d5cff" />
      <pointLight position={[4, -1, 2]} intensity={10} color="#ff6bd6" />

      {/* Offline-safe studio lighting (no HDR download) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[-5, 1, 2]} scale={[4, 6, 1]} color="#8b7bff" />
        <Lightformer form="rect" intensity={2.5} position={[5, 0, 2]} scale={[4, 6, 1]} color="#ff6bd6" />
        <Lightformer form="ring" intensity={2} position={[0, 0, 6]} scale={6} />
      </Environment>

      <Rig />

      <Sparkles count={90} scale={[14, 8, 10]} size={2.2} speed={0.3} opacity={0.6} color="#b9b0ff" />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.5} scale={14} blur={2.6} far={4} color="#000" />
    </>
  )
}
