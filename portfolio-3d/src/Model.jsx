import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useGLTF, Float } from '@react-three/drei'
import * as THREE from 'three'

const MODEL_URL = `${import.meta.env.BASE_URL}model.glb`

// Draco decoder is bundled locally (public/draco) so compressed models load offline too.
useGLTF.setDecoderPath(`${import.meta.env.BASE_URL}draco/`)

// Normalise any model: center it and scale to ~2.4 units tall so it always fits the scene.
function Fitted({ scene }) {
  const group = useRef()
  const cloned = useMemo(() => scene.clone(true), [scene])

  useLayoutEffect(() => {
    const box = new THREE.Box3().setFromObject(cloned)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const s = 2.4 / Math.max(size.x, size.y, size.z || 1)
    cloned.position.sub(center)
    group.current.scale.setScalar(s)
    cloned.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
        if (o.material) o.material.envMapIntensity = 1.2
      }
    })
  }, [cloned])

  return (
    <group ref={group}>
      <primitive object={cloned} />
    </group>
  )
}

function RealModel() {
  const { scene } = useGLTF(MODEL_URL)
  return <Fitted scene={scene} />
}

// Shown until public/model.glb exists
function Placeholder() {
  return (
    <mesh castShadow>
      <torusKnotGeometry args={[0.8, 0.28, 220, 32]} />
      <meshStandardMaterial color="#8b7bff" metalness={0.85} roughness={0.18} envMapIntensity={1.4} />
    </mesh>
  )
}

export default function Model(props) {
  const [hasModel, setHasModel] = useState(null)

  useEffect(() => {
    // Vite dev/preview serve index.html for unknown paths, so check content type too.
    fetch(MODEL_URL, { method: 'HEAD' })
      .then((r) => setHasModel(r.ok && !(r.headers.get('content-type') || '').includes('text/html')))
      .catch(() => setHasModel(false))
  }, [])

  if (hasModel === null) return null

  return (
    <group {...props}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        {hasModel ? <RealModel /> : <Placeholder />}
      </Float>
    </group>
  )
}
