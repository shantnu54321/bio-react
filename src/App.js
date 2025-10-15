import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { PlantCell, AnimalCell } from './components/CellModels';
import './App.css';

// Loading component for GLTF models
function LoadingFallback() {
  return (
    <Text
      position={[0, 0, 0]}
      fontSize={0.3}
      color="white"
      anchorX="center"
      anchorY="middle"
    >
      Loading Cell Model...
    </Text>
  );
}

// Cell Components (unchanged)
function CellNucleus({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
    }
  });

  return (
    <Float speed={0.3} rotationIntensity={0.1} floatIntensity={0.2}>
      <mesh 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color="#674523ff"
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      
      <mesh position={[0.3, 0.2, 0.2]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {hovered && (
        <Text
          position={[position[0], position[1] + 1.4, position[2]]}
          fontSize={0.18}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Nucleus
        </Text>
      )}
    </Float>
  );
}

function Mitochondria({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.008;
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial 
            color="#8B0000"
            roughness={0.3}
          />
        </mesh>
        <mesh rotation={[0.5, 0, 0]}>
          <torusGeometry args={[0.2, 0.05, 8, 16]} />
          <meshStandardMaterial color="#A52A2A" />
        </mesh>
      </group>
      
      {hovered && (
        <Text
          position={[position[0], position[1] + 0.6, position[2]]}
          fontSize={0.14}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Mitochondria
        </Text>
      )}
    </Float>
  );
}

function CellMembrane() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  return (
    <mesh 
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[2.8, 32, 32]} />
      <meshStandardMaterial
        color="#4682B4"
        transparent={true}
        opacity={0.15}
        roughness={0.6}
      />
      
      {hovered && (
        <Text
          position={[0, 3.2, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Cell Membrane
        </Text>
      )}
    </mesh>
  );
}

function EndoplasmicReticulum() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={0.4} rotationIntensity={0.2} floatIntensity={0.3}>
      <group 
        ref={meshRef} 
        position={[-1.0, 0.3, 0.5]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh>
          <torusGeometry args={[0.9, 0.2, 16, 32]} />
          <meshStandardMaterial color="#D2691E" />
        </mesh>
        <mesh rotation={[0.3, 0.5, 0]}>
          <torusGeometry args={[0.7, 0.15, 12, 24]} />
          <meshStandardMaterial color="#CD853F" />
        </mesh>
        
        <mesh position={[0.8, 0.4, 0.3]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
        <mesh position={[0.4, -0.3, 0.6]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
      </group>
      
      {hovered && (
        <Text
          position={[-1.0, 1.3, 0.5]}
          fontSize={0.16}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Endoplasmic Reticulum
        </Text>
      )}
    </Float>
  );
}

function GolgiApparatus({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.004;
    }
  });

  return (
    <Float speed={0.6} rotationIntensity={0.25} floatIntensity={0.35}>
      <group 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.25, 0.3, 0.1, 8]} />
          <meshStandardMaterial color="#32CD32" />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.28, 0.25, 0.1, 8]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.25, 0.28, 0.1, 8]} />
          <meshStandardMaterial color="#006400" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.25, 0.1, 8]} />
          <meshStandardMaterial color="#32CD32" />
        </mesh>
      </group>
      
      {hovered && (
        <Text
          position={[position[0], position[1] + 0.5, position[2]]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Golgi Apparatus
        </Text>
      )}
    </Float>
  );
}

function Ribosomes() {
  const positions = [
    [1.2, 0.6, -0.7], [0.7, -0.9, 0.8], [-1.3, 0.4, -0.5],
    [1.0, -0.7, -0.9], [-0.7, 0.9, 0.6], [0.3, -1.1, 0.4],
    [-1.1, -0.5, 0.7], [0.9, 0.8, 0.5], [-0.4, -0.8, -0.8]
  ];

  return (
    <>
      {positions.map((position, index) => (
        <RibosomeComponent key={index} position={position} />
      ))}
    </>
  );
}

function RibosomeComponent({ position }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.02;
      meshRef.current.rotation.y += 0.015;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
    </Float>
  );
}

function CellScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-3, -3, 3]} intensity={0.4} color="#87CEEB" />
      <pointLight position={[2, -2, -3]} intensity={0.3} color="#FF6B6B" />
      
      <CellMembrane />
      <CellNucleus position={[0, 0, 0]} />
      <Mitochondria position={[1.5, 0.4, 0.8]} />
      <Mitochondria position={[-1.2, -0.5, 0.6]} />
      <Mitochondria position={[0.8, -0.9, -0.7]} />
      <EndoplasmicReticulum />
      <GolgiApparatus position={[1.1, -0.4, -0.8]} />
      <Ribosomes />
      
      <Sparkles
        count={50}
        scale={8}
        size={1}
        speed={0.1}
        color="#ffffff"
        opacity={0.3}
      />
    </>
  );
}

// Dark Mode Toggle
function DarkModeToggle({ darkMode, toggleDarkMode }) {
  return (
    <button
      className="dark-mode-toggle"
      onClick={toggleDarkMode}
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

// Navigation Component - FIXED ALIGNMENT
// Navigation Component - SLIM VERSION
// Navigation Component - ULTRA SLIM VERSION
function Navigation() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      className="nav ultra-slim-nav"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="nav-content ultra-slim-nav-content">
        <motion.div 
          className="nav-brand ultra-slim-brand"
          whileHover={{ scale: 1.05 }}
        >
          <span className="logo ultra-slim-logo">🔬</span>
          <span className="brand-text ultra-slim-brand-text">CellExplorer</span>
        </motion.div>
        
        <div className="nav-links ultra-slim-nav-links">
          <motion.a
            whileHover={{ scale: 1.05, color: "#00b4d8" }}
            transition={{ duration: 0.2 }}
            className="nav-link ultra-slim-nav-link"
            onClick={() => scrollToSection('hero')}
            style={{ cursor: 'pointer' }}
          >
            Home
          </motion.a>

          <div 
            className="dropdown ultra-slim-dropdown"
            onMouseEnter={() => setActiveDropdown('topics')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <motion.a
              className="nav-link dropdown-button ultra-slim-nav-link"
              whileHover={{ scale: 1.05, color: "#00b4d8" }}
              transition={{ duration: 0.2 }}
              style={{ cursor: 'pointer' }}
            >
              Topics <span className="dropdown-arrow ultra-slim-dropdown-arrow">▼</span>
            </motion.a>
            
            <motion.div 
              className="dropdown-content ultra-slim-dropdown-content"
              initial={{ opacity: 0, y: -5 }}
              animate={{ 
                opacity: activeDropdown === 'topics' ? 1 : 0, 
                y: activeDropdown === 'topics' ? 0 : -5
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ pointerEvents: activeDropdown === 'topics' ? 'auto' : 'none' }}
            >
              <div className="submenu ultra-slim-submenu">
                <a className="dropdown-item submenu-title ultra-slim-dropdown-item">
                  Cell Types <span className="submenu-arrow ultra-slim-submenu-arrow">▶</span>
                </a>
                <div className="submenu-content ultra-slim-submenu-content">
                  <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('prokaryotic')}>Prokaryotic Cells</a>
                  <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('eukaryotic')}>Eukaryotic Cells</a>
                  <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('plant-cells')}>Plant Cells</a>
                  <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('animal-cells')}>Animal Cells</a>
                </div>
              </div>
              
              <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('cell-theory')}>Cell Theory</a>
              <a className="dropdown-item ultra-slim-dropdown-item" href="cell_division.html" >Cell Division</a>
              <a className="dropdown-item ultra-slim-dropdown-item" href="mitosis.html" >Mitosis</a>
              <a className="dropdown-item ultra-slim-dropdown-item" href="meiosis.html" >Meiosis</a>
              <a className="dropdown-item ultra-slim-dropdown-item" onClick={() => scrollToSection('organelles')}>Organelles</a>
            </motion.div>
          </div>

          <motion.a
            whileHover={{ scale: 1.05, color: "#00b4d8" }}
            transition={{ duration: 0.2 }}
            className="nav-link ultra-slim-nav-link"
              href="credits.html"   // ← REPLACE WITH THIS LINE
            style={{ cursor: 'pointer' }}
          >
            Credits
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, color: "#00b4d8" }}
            transition={{ duration: 0.2 }}
            className="nav-link ultra-slim-nav-link"
            onClick={() => scrollToSection('profile')}
            style={{ cursor: 'pointer' }}
          >
            Profile
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}

// Cell Theory Section
function CellTheorySection() {
  return (
    <section className="content-section" id="cell-theory">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Cell Theory</h2>
        <div className="content-grid">
          <div className="content-text">
            <p>
              Cell Theory is the foundation of modern biology. It states that all living organisms are composed of cells, 
              cells are the basic units of life, and all cells come from pre-existing cells.
            </p>
            <p>
              This fundamental concept helps us understand how life functions at its most basic level and forms the basis 
              for all biological research and medical science.
            </p>
          </div>
          
          <div className="content-visual">
            <div className="feature-card">
              <h3>Key Principles</h3>
              <ul>
                <li>All living things are made of cells</li>
                <li>Cells are the basic unit of life</li>
                <li>New cells come from existing cells</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Prokaryotic Cells Section
function ProkaryoticCellsSection() {
  return (
    <section className="content-section alt-section" id="prokaryotic">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Prokaryotic Cells</h2>
        <div className="content-grid reversed">
          <div className="content-text">
            <p>
              <strong>Prokaryotic cells</strong> are simple, single-celled organisms that lack a nucleus and other membrane-bound organelles. 
              They are the most ancient and abundant forms of life on Earth.
            </p>
            <p>
              These cells are typically smaller than eukaryotic cells and include bacteria and archaea. They have a simple structure 
              with DNA floating freely in the cytoplasm and a cell wall that provides protection and shape.
            </p>
            <p>
              Prokaryotes reproduce quickly through binary fission and can survive in extreme environments where other life forms cannot.
            </p>
          </div>
          
          <div className="content-visual">
            <div className="feature-card">
              <h3>Key Features</h3>
              <ul>
                <li>No nucleus</li>
                <li>No membrane-bound organelles</li>
                <li>Small size (1-5 micrometers)</li>
                <li>Simple structure</li>
                <li>Rapid reproduction</li>
                <li>Found in bacteria and archaea</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Eukaryotic Cells Section
function EukaryoticCellsSection() {
  return (
    <section className="content-section" id="eukaryotic">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Eukaryotic Cells</h2>
        <div className="content-grid">
          <div className="content-text">
            <p>
              <strong>Eukaryotic cells</strong> are complex cells that contain a nucleus and various membrane-bound organelles. 
              They make up all multicellular organisms including plants, animals, fungi, and protists.
            </p>
            <p>
              These cells are larger than prokaryotic cells and have specialized structures that allow them to perform complex functions. 
              The nucleus houses the genetic material, while organelles like mitochondria and chloroplasts perform specific tasks.
            </p>
            <p>
              Eukaryotic cells can form complex multicellular organisms through cell specialization and organization into tissues and organs.
            </p>
          </div>
          
          <div className="content-visual">
            <div className="feature-card">
              <h3>Key Features</h3>
              <ul>
                <li>Has a nucleus</li>
                <li>Membrane-bound organelles</li>
                <li>Larger size (10-100 micrometers)</li>
                <li>Complex structure</li>
                <li>Forms multicellular organisms</li>
                <li>Found in plants, animals, fungi</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Plant Cells Section
function PlantCellsSection() {
  return (
    <section className="content-section alt-section" id="plant-cells">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Plant Cells</h2>
        <div className="content-grid reversed">
          
          <div className="content-text">
            <p>
              <strong>Plant cells</strong> are eukaryotic cells that have unique features allowing them to perform photosynthesis 
              and provide structural support. They are the building blocks of all plant life.
            </p>
            <p>
              These cells contain chloroplasts for photosynthesis, a large central vacuole for storage, and a rigid cell wall 
              made of cellulose that provides structural support and protection.
            </p>
          </div>
          
          <div className="model-container">
            <div className="model-viewer">
              <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} />
                <Suspense fallback={<LoadingFallback />}>
                  <PlantCell scale={0.8} />
                </Suspense>
                <OrbitControls enableZoom={true} />
              </Canvas>
            </div>
            <div className="feature-card">
              <h3>Unique Features</h3>
              <ul>
                <li>Cell wall made of cellulose</li>
                <li>Chloroplasts for photosynthesis</li>
                <li>Large central vacuole</li>
                <li>Rectangular shape</li>
              </ul>
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  );
}

// Animal Cells Section
function AnimalCellsSection() {
  return (
    <section className="content-section" id="animal-cells">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Animal Cells</h2>
        <div className="content-grid">
          
          <div className="model-container">
            <div className="model-viewer">
              <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} />
                <Suspense fallback={<LoadingFallback />}>
                  <AnimalCell scale={0.8} />
                </Suspense>
                <OrbitControls enableZoom={true} />
              </Canvas>
            </div>
            <div className="feature-card">
              <h3>Unique Features</h3>
              <ul>
                <li>No cell wall</li>
                <li>No chloroplasts</li>
                <li>Multiple small vacuoles</li>
                <li>Flexible, round shape</li>
              </ul>
            </div>
          </div>
          
          <div className="content-text">
            <p>
              <strong>Animal cells</strong> are eukaryotic cells that lack cell walls and chloroplasts. They form all animal tissues 
              and have the ability to move and respond quickly to their environment.
            </p>
            <p>
              These cells are characterized by their flexible shape, numerous small vacuoles, and centrioles that help in cell division.
            </p>
          </div>
          
        </div>
      </motion.div>
    </section>
  );
}

// Organelles Section
function OrganellesSection() {
  return (
    <section className="content-section alt-section" id="organelles">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Cell Organelles</h2>
        <div className="content-grid">
          <div className="content-text">
            <p>
              Organelles are specialized structures within cells that perform specific functions. 
              Each organelle has a unique role in keeping the cell alive and functioning properly.
            </p>
            <p>
              Major organelles include the nucleus (control center), mitochondria (powerhouse), 
              endoplasmic reticulum (transport system), and Golgi apparatus (packaging center).
            </p>
          </div>
          
          <div className="content-visual">
            <div className="feature-card">
              <h3>Main Organelles</h3>
              <ul>
                <li>Nucleus - Controls cell</li>
                <li>Mitochondria - Makes energy</li>
                <li>Ribosomes - Makes proteins</li>
                <li>Golgi - Packages materials</li>
                <li>ER - Transport system</li>
                <li>Vacuoles - Storage</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Quick Navigation Cards
function CellTypeCard({ title, description, icon, delay, targetId }) {
  const [isHovered, setIsHovered] = useState(false);

  const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="simple-card clickable-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05,
        y: -5,
        transition: { duration: 0.3 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => scrollToSection(targetId)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-arrow">→</div>
    </motion.div>
  );
}

// Main App Component
function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentCell, setCurrentCell] = useState('animal');
  const [darkMode, setDarkMode] = useState(false);

  const handleMouseMove = (e) => {
    setMousePosition({
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1
    });
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const cellTypes = [
    {
      title: "Prokaryotic Cells",
      description: "Simple cells without nucleus, found in bacteria",
      icon: "🦠",
      delay: 0.1,
      targetId: "prokaryotic"
    },
    {
      title: "Eukaryotic Cells",
      description: "Complex cells with nucleus, found in plants and animals",
      icon: "🔬",
      delay: 0.2,
      targetId: "eukaryotic"
    },
    {
      title: "Plant Cells",
      description: "Eukaryotic cells with cell walls and chloroplasts",
      icon: "🌿",
      delay: 0.3,
      targetId: "plant-cells"
    },
    {
      title: "Animal Cells",
      description: "Eukaryotic cells without cell walls, can move",
      icon: "🐾",
      delay: 0.4,
      targetId: "animal-cells"
    }
  ];

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      <div className="background-overlay"></div>

      <Navigation />

      <DarkModeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="hero-container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="hero-title">
                Discover
                <span className="accent-text"> Cell Biology</span>
              </h1>
              
              <p className="hero-description">
                Explore the amazing world of cells - the basic building blocks of all living things. 
                Learn about different cell types, their structures, and how they work together to create life.
              </p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <motion.button
                  className="btn btn-primary"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(74, 0, 224, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('cell-types-overview').scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Cell Types
                </motion.button>
                <motion.button
                  className="btn btn-secondary"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(0, 180, 216, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('cell-theory').scrollIntoView({ behavior: 'smooth' })}
                >
                  Learn Cell Theory
                </motion.button>
              </motion.div>
            </motion.div>

            <div className="hero-visual">
              <div className="canvas-container">
                <Canvas
                  camera={{ 
                    position: [0, 0, 8], 
                    fov: 60,
                    near: 0.1,
                    far: 1000 
                  }}
                  shadows
                  gl={{ 
                    antialias: true,
                    alpha: true 
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'transparent'
                  }}
                >
                  <ambientLight intensity={0.6} />
                  <directionalLight
                    position={[5, 5, 5]}
                    intensity={1.2}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                    color="#ffffff"
                  />
                  <pointLight position={[-5, -5, 5]} intensity={0.4} color="#4a90e2" />
                  <pointLight position={[3, -3, -3]} intensity={0.3} color="#ff6b6b" />
                  <pointLight position={[0, 8, 2]} intensity={0.5} color="#ffffff" />
                  
                  <Suspense fallback={<LoadingFallback />}>
                    {currentCell === 'animal' ? (
                      <AnimalCell position={[0, 0, 0]} scale={1} />
                    ) : (
                      <PlantCell position={[0, 0, 0]} scale={1} />
                    )}
                    <Mitochondria position={[2, 1, 1]} />
                    <Mitochondria position={[-1, -1, 2]} />
                  </Suspense>
                  
                  <OrbitControls 
                    enableZoom={true}
                    enablePan={true}
                    enableRotate={true}
                    minDistance={4}
                    maxDistance={15}
                    autoRotate={true}
                    autoRotateSpeed={0.8}
                    rotateSpeed={0.8}
                    zoomSpeed={0.8}
                    panSpeed={0.8}
                  />
                </Canvas>
              </div>
            </div>
          </div>
        </section>

        <section className="facts-section" id="cell-types-overview">
          <motion.div
            className="section-container"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Types of Cells</h2>
            <p className="section-subtitle">
              Click on any cell type to learn more about its structure and function
            </p>
            <div className="facts-grid">
              {cellTypes.map((cellType, index) => (
                <CellTypeCard
                  key={index}
                  {...cellType}
                />
              ))}
            </div>
          </motion.div>
        </section>

        <CellTheorySection />
        <ProkaryoticCellsSection />
        <EukaryoticCellsSection />
        <PlantCellsSection />
        <AnimalCellsSection />
        <OrganellesSection />

        <motion.section 
          className="cta-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-container">
            <h2>Ready to Learn More?</h2>
            <p>Continue exploring the fascinating world of cellular biology</p>
            <motion.button
              className="btn btn-large"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 15px 40px rgba(138, 201, 38, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}
            >
              Back to Top
            </motion.button>
          </div>
        </motion.section>
      </main>

      {/* Professional Footer */}
      <footer className="professional-footer">
        <div className="footer-content">
          <div className="copyright">
            &copy; 2024 CellExplorer. All rights reserved.
          </div>
          <div className="contact-info">
            Contact: <a href="mailto:shan01tnu.com">shantnu.com</a>
          </div>
        </div>
      </footer>

      <motion.div
        className="custom-cursor"
        animate={{
          x: mousePosition.x * 20,
          y: mousePosition.y * 20
        }}
        transition={{ type: "spring", damping: 10 }}
      />
    </div>
  );
}

export default App;