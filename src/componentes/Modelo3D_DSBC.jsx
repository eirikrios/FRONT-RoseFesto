import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import modelUrl from '../assets/models/CAD_DSBC_40_180_PPV.glb'; // <- importa a URL

function DSBC() {
  const { scene } = useGLTF(modelUrl);
  return <primitive object={scene} />;
}

export default function Modelo3D_DSBC() {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <Canvas camera={{ position: [80, 0, 80], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <Environment preset="city" />
        <DSBC />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}

