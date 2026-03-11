"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { TextureLoader } from "three";
import { useRef } from "react";

function Globe() {

  const ref = useRef();
  const earth = useLoader(TextureLoader, "/earth.jpg");


  useFrame(() => {
    ref.current.rotation.y += 0.003;
  });

  return (
    <mesh ref={ref} position={[0, 2.63, 0]}>
      <sphereGeometry args={[0.6, 64, 64]} />
      <meshStandardMaterial map={earth} />
    </mesh>
  );
}

function Stand() {
  return (
    <>
      {/* Base touching table */}
      <mesh position={[0, 1.30, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.05, 32]} />
        <meshStandardMaterial color="#555555" metalness={0.6} roughness={0.3}/>
      </mesh>

      {/* Vertical rod */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 2.2, 32]} />
        <meshStandardMaterial color="silver" metalness={1} roughness={0.2}/>
      </mesh>

      {/* Top holder */}
      <mesh position={[0, 3.4, 0]} castShadow>
        <sphereGeometry args={[0.07, 32, 32]} />
        <meshStandardMaterial color="silver" metalness={1}/>
      </mesh>
    </>
  );
}

function Table() {

  const wood = useLoader(TextureLoader, "/wood.jpg");

  return (
    <>
      {/* Table top */}
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.15, 2]} />
        <meshStandardMaterial map={wood} />
      </mesh>

      {/* Legs */}
      {[[-1.3,0.6,-0.8],[1.3,0.6,-0.8],[-1.3,0.6,0.8],[1.3,0.6,0.8]].map((pos,i)=>(
        <mesh key={i} position={pos} castShadow>
          <boxGeometry args={[0.12,1.2,0.12]} />
          <meshStandardMaterial map={wood}/>
        </mesh>
      ))}
    </>
  );
}

function Room() {

  const floor = useLoader(TextureLoader, "/floor.jpg");
  const wall = useLoader(TextureLoader, "/wall.jpg");

  return (
    <>
      {/* Floor */}
      <mesh rotation={[-Math.PI/2,0,0]} receiveShadow>
        <planeGeometry args={[30,30]} />
        <meshStandardMaterial map={floor}/>
      </mesh>

      {/* Walls */}
      <mesh position={[0,5,-10]}>
        <planeGeometry args={[30,10]} />
        <meshStandardMaterial map={wall}/>
      </mesh>

      <mesh rotation={[0,Math.PI/2,0]} position={[-15,5,0]}>
        <planeGeometry args={[30,10]} />
        <meshStandardMaterial map={wall}/>
      </mesh>

      <mesh rotation={[0,-Math.PI/2,0]} position={[15,5,0]}>
        <planeGeometry args={[30,10]} />
        <meshStandardMaterial map={wall}/>
      </mesh>
    </>
  );
}

export default function GlobeScene() {

  return (
    <Canvas
      shadows
      camera={{position:[5,3,6], fov:50}}
    >

      {/* Lighting */}
      <ambientLight intensity={0.4}/>
      <directionalLight
        position={[5,8,5]}
        intensity={2}
        castShadow
      />

      {/* HDR Environment */}
      <Environment preset="apartment"/>

      {/* Scene */}
      <Room/>
      <Table/>
      <Stand/>
      <Globe/>

      {/* Controls */}
      <OrbitControls enableZoom/>

    </Canvas>
  );
}