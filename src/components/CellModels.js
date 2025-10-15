import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Text, Float } from '@react-three/drei';

// Animal Cell using GLTF model
export function AnimalCell({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef();
  const [hoveredPart, setHoveredPart] = useState(null);

  // Load GLTF model with error handling
  const { scene } = useGLTF('/models/animal_cell_2.0_-_annotated_in_english/scene.gltf');

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* GLTF Model with bright colors */}
      {scene ? (
        <group
          onPointerOver={() => setHoveredPart('animal cell')}
          onPointerOut={() => setHoveredPart(null)}
        >
          <primitive object={scene} />
          
          {/* BRIGHT LIGHTS */}
          <pointLight position={[3, 3, 3]} intensity={3} color="#FF0000" />
          <pointLight position={[-3, -3, 3]} intensity={2} color="#00FF00" />
          <pointLight position={[0, 5, 0]} intensity={2} color="#0000FF" />
        </group>
      ) : (
        // Bright fallback
        <BrightFallbackCell type="animal" />
      )}
      
      {/* Interactive Labels */}
      {hoveredPart === 'animal cell' && (
        <Text
          position={[0, 4, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          Animal Cell
        </Text>
      )}
    </group>
  );
}

// Plant Cell using GLTF model
export function PlantCell({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef();
  const [hoveredPart, setHoveredPart] = useState(null);

  // Load GLTF model with error handling
  const { scene } = useGLTF('/models/plant cell/scene.gltf');

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* GLTF Model with bright colors */}
      {scene ? (
        <group
          onPointerOver={() => setHoveredPart('plant cell')}
          onPointerOut={() => setHoveredPart(null)}
        >
          <primitive object={scene} />
          
          {/* BRIGHT LIGHTS */}
          <pointLight position={[3, 3, 3]} intensity={3} color="#FFFF00" />
          <pointLight position={[-3, -3, 3]} intensity={2} color="#FF00FF" />
          <pointLight position={[0, 5, 0]} intensity={2} color="#00FFFF" />
        </group>
      ) : (
        // Bright fallback
        <BrightFallbackCell type="plant" />
      )}
      
      {/* Interactive Labels */}
      {hoveredPart === 'plant cell' && (
        <Text
          position={[0, 4, 0]}
          fontSize={0.2}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          Plant Cell
        </Text>
      )}
    </group>
  );
}

// Bright Fallback component with simple colors
function BrightFallbackCell({ type = 'animal' }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  // SIMPLE BRIGHT COLORS
  const cellColor = type === 'animal' ? '#FF0000' : '#00FF00'; // Red / Green

  return (
    <group>
      {/* SIMPLE BRIGHT CELL */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial
          color={cellColor}
          emissive={cellColor}
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* SIMPLE ORGANELLES */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 1.5;
        return (
          <mesh key={i} position={[
            Math.cos(angle) * radius,
            Math.sin(angle) * 0.5,
            Math.sin(angle) * radius
          ]}>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshStandardMaterial 
              color={type === 'animal' ? '#00FF00' : '#FF0000'}
            />
          </mesh>
        );
      })}
      
      {/* SIMPLE NUCLEUS */}
      <mesh position={[0.5, 0.3, 0.2]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial
          color={type === 'animal' ? '#0000FF' : '#FFFF00'}
        />
      </mesh>
      
      {/* SIMPLE TEXT LABEL */}
      <Text
        position={[0, 3, 0]}
        fontSize={0.2}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
      >
        {type === 'animal' ? 'Animal Cell' : 'Plant Cell'}
      </Text>
    </group>
  );
}

// Preload GLTF models
useGLTF.preload('/models/animal_cell_2.0_-_annotated_in_english/scene.gltf');
useGLTF.preload('/models/plant cell/scene.gltf');