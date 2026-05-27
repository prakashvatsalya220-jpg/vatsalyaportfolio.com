import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MARKET_NODES } from '../data/portfolioData';
import { MarketNode } from '../types';

interface ThreeCanvasProps {
  activeScene: 'globe' | 'terrain' | 'cubes';
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
}

export default function ThreeCanvas({
  activeScene,
  selectedNodeId,
  onNodeClick,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNodeName, setHoveredNodeName] = useState<string | null>(null);
  
  // Keep props and state in refs to access in the raw WebGL animation loop securely
  const activeSceneRef = useRef(activeScene);
  const selectedNodeIdRef = useRef(selectedNodeId);
  const onNodeClickRef = useRef(onNodeClick);

  useEffect(() => {
    activeSceneRef.current = activeScene;
  }, [activeScene]);

  useEffect(() => {
    selectedNodeIdRef.current = selectedNodeId;
  }, [selectedNodeId]);

  useEffect(() => {
    onNodeClickRef.current = onNodeClick;
  }, [onNodeClick]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Get actual bounding size
    let width = container.clientWidth || 500;
    let height = container.clientHeight || 400;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // transparent background to blend with our web design

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    // 4. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x10b981, 0.5); // green tint accent light
    dirLight2.position.set(-5, -5, 2);
    scene.add(dirLight2);

    // 5. Structure groups
    const globeGroup = new THREE.Group();
    const terrainGroup = new THREE.Group();
    const cubesGroup = new THREE.Group();

    scene.add(globeGroup);
    scene.add(terrainGroup);
    scene.add(cubesGroup);

    // --- GLOBE SCENE BUILD ---
    // Central wired sphere (Earth wireframe)
    const globeGeo = new THREE.SphereGeometry(3, 24, 24);
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0x1f2937,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // Latitudinal orbit rings
    const ringGeo = new THREE.RingGeometry(3.02, 3.04, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2;
    globeGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    globeGroup.add(ring2);

    // Add hot spot node meshes to Globe Group
    const nodeSpheres: THREE.Mesh[] = [];
    const trailGeometries: THREE.RingGeometry[] = [];
    const trailMaterials: THREE.MeshBasicMaterial[] = [];

    MARKET_NODES.forEach((node) => {
      // Scale size of sphere based on market size ($ Billion)
      const sphereRadius = 0.15 + (node.size / 500) * 0.25;
      const nodeGeo = new THREE.SphereGeometry(sphereRadius, 16, 16);
      
      const nodeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(node.color),
        roughness: 0.2,
        metalness: 0.8,
        emissive: new THREE.Color(node.color),
        emissiveIntensity: node.id === selectedNodeId ? 1.5 : 0.4,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      
      // Position coordinate fields mapped from custom data
      nodeMesh.position.set(node.x, node.y, node.z);
      nodeMesh.userData = { nodeId: node.id, name: node.name, size: node.size, cagr: node.cagr };
      globeGroup.add(nodeMesh);
      nodeSpheres.push(nodeMesh);

      // Add simple orbit trail ring for each node
      const pointDist = Math.sqrt(node.x * node.x + node.y * node.y + node.z * node.z);
      const trailGeo = new THREE.RingGeometry(pointDist - 0.02, pointDist + 0.02, 32);
      const trailMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
      });
      const trail = new THREE.Mesh(trailGeo, trailMat);
      // Align trail roughly with point
      trail.lookAt(node.x, node.y, node.z);
      globeGroup.add(trail);

      trailGeometries.push(trailGeo);
      trailMaterials.push(trailMat);
    });


    // --- TERRAIN SCENE BUILD ---
    // Beautiful mathematical projections wave grid (wavy wireframe terrain)
    const gridSizeX = 24;
    const gridSizeY = 24;
    const terrainGeo = new THREE.PlaneGeometry(8, 8, gridSizeX, gridSizeY);
    
    // Deform vertices to create wavy terrain
    const posAttribute = terrainGeo.attributes.position;
    for (let i = 0; i < posAttribute.count; i++) {
      const x = posAttribute.getX(i);
      const y = posAttribute.getY(i);
      // Create a nice mathematical landscape consisting of sine wave overlays
      const z = Math.sin(x * 1.2) * Math.cos(y * 1.2) * 0.5 + Math.sin(x * 0.4) * 0.3;
      posAttribute.setZ(i, z);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.rotation.x = -Math.PI / 3; // Tilt back
    terrainMesh.position.y = -1;
    terrainGroup.add(terrainMesh);

    // Floating forecast target pins on the landscape grid
    const pinGeo = new THREE.ConeGeometry(0.18, 0.5, 4);
    MARKET_NODES.forEach((node, idx) => {
      const pinMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(node.color),
        flatShading: true,
        emissive: new THREE.Color(node.color),
        emissiveIntensity: 0.5,
      });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      // Arrange linearly or based on data
      const xPos = -3 + idx * 1.2;
      const yPos = Math.sin(xPos * 1.2) * 0.5 -0.3;
      pin.position.set(xPos, yPos + 0.3, Math.cos(xPos * 1.2) * 2 - 1);
      pin.rotation.x = Math.PI; // upside down cone pointing at points
      pin.userData = { nodeId: node.id, name: node.name };
      terrainGroup.add(pin);
    });


    // --- CUBES SCENE BUILD ---
    // Modern styled individual segment bar columns rising based on metrics
    const barWidth = 0.5;
    MARKET_NODES.forEach((node, idx) => {
      // Heights are scaled according to CAGR percentage values
      const barHeight = 0.5 + (node.cagr / 30) * 3.5;
      const barGeo = new THREE.BoxGeometry(barWidth, barHeight, barWidth);
      
      const barMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(node.color),
        roughness: 0.3,
        metalness: 0.7,
        transparent: true,
        opacity: 0.85,
      });
      const bar = new THREE.Mesh(barGeo, barMat);
      
      // Compute column arrangement grid position
      const columns = 3;
      const r = Math.floor(idx / columns);
      const c = idx % columns;
      const x = (c - (columns - 1) / 2) * 1.8;
      const z = (r - 1) * 1.8;
      const y = barHeight / 2 - 2; // base of column grounded
      
      bar.position.set(x, y, z);
      bar.userData = { nodeId: node.id, name: node.name, size: node.size, cagr: node.cagr };
      cubesGroup.add(bar);

      // Add a small floating indicator sphere above the bar representing high forecasted index
      const peakGeo = new THREE.SphereGeometry(0.12, 8, 8);
      const peakMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(node.color),
      });
      const peak = new THREE.Mesh(peakGeo, peakMat);
      peak.position.set(x, y + barHeight / 2 + 0.3, z);
      cubesGroup.add(peak);
    });

    // Tilt cubes group for deep perspective view angles
    cubesGroup.rotation.x = Math.PI / 8;
    cubesGroup.rotation.y = -Math.PI / 6;


    // --- RENDERING INTEGRATION & INTERACTIVITY ---
    // Raycasting for interactive click points
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      // Update Hovered elements
      raycaster.setFromCamera(mouse, camera);
      let hoveredObj: THREE.Object3D | null = null;

      if (activeSceneRef.current === 'globe') {
        const intersects = raycaster.intersectObjects(nodeSpheres);
        if (intersects.length > 0) {
          hoveredObj = intersects[0].object;
        }
      } else if (activeSceneRef.current === 'cubes') {
        const intersects = raycaster.intersectObjects(cubesGroup.children);
        if (intersects.length > 0) {
          hoveredObj = intersects[0].object;
        }
      } else if (activeSceneRef.current === 'terrain') {
        const intersects = raycaster.intersectObjects(terrainGroup.children);
        const filtered = intersects.filter(i => i.object.userData.nodeId);
        if (filtered.length > 0) {
          hoveredObj = filtered[0].object;
        }
      }

      if (hoveredObj && hoveredObj.userData.name) {
        setHoveredNodeName(`${hoveredObj.userData.name} (CAGR: ${hoveredObj.userData.cagr || 'N/A'}%)`);
        document.body.style.cursor = 'pointer';
      } else {
        setHoveredNodeName(null);
        document.body.style.cursor = 'default';
      }
    };

    const handleCanvasClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      let targetGroup: THREE.Object3D[] = [];

      if (activeSceneRef.current === 'globe') {
        targetGroup = nodeSpheres;
      } else if (activeSceneRef.current === 'cubes') {
        // filter out columns
        targetGroup = cubesGroup.children.filter(obj => obj.userData.nodeId);
      } else if (activeSceneRef.current === 'terrain') {
        targetGroup = terrainGroup.children.filter(obj => obj.userData.nodeId);
      }

      const intersects = raycaster.intersectObjects(targetGroup);
      if (intersects.length > 0) {
        const clickedObj = intersects[0].object;
        const id = clickedObj.userData.nodeId;
        if (id && onNodeClickRef.current) {
          onNodeClickRef.current(id);
        }
      }
    };

    container.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('click', handleCanvasClick);

    // Render loop tracker
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // State Scene Visibility Switching logic
      globeGroup.visible = activeSceneRef.current === 'globe';
      terrainGroup.visible = activeSceneRef.current === 'terrain';
      cubesGroup.visible = activeSceneRef.current === 'cubes';

      // 3D Scene subtle rotations & animations
      if (activeSceneRef.current === 'globe') {
        globeGroup.rotation.y = elapsed * 0.12; // slow orb rotation
        // Pulse the active selected cluster node
        nodeSpheres.forEach((sphere) => {
          const mat = sphere.material as THREE.MeshStandardMaterial;
          if (sphere.userData.nodeId === selectedNodeIdRef.current) {
            mat.emissiveIntensity = 1.6 + Math.sin(elapsed * 5) * 0.6;
            const scale = 1.0 + Math.sin(elapsed * 3) * 0.08;
            sphere.scale.set(scale, scale, scale);
          } else {
            mat.emissiveIntensity = 0.4;
            sphere.scale.set(1.0, 1.0, 1.0);
          }
        });
      }

      if (activeSceneRef.current === 'terrain') {
        // Wave movement simulation on wireframe map
        const posAttr = terrainMesh.geometry.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const z = Math.sin(x * 1.2 + elapsed * 1.5) * Math.cos(y * 1.2 + elapsed * 1.0) * 0.4 + Math.sin(x * 0.4) * 0.2;
          posAttr.setZ(i, z);
        }
        terrainMesh.geometry.computeVertexNormals();
        terrainMesh.geometry.attributes.position.needsUpdate = true;
        
        terrainGroup.rotation.z = Math.sin(elapsed * 0.2) * 0.05;
      }

      if (activeSceneRef.current === 'cubes') {
        cubesGroup.rotation.y = -Math.PI / 6 + Math.sin(elapsed * 0.15) * 0.25;
        
        // Bob heights subtly
        cubesGroup.children.forEach((obj, idx) => {
          if (obj instanceof THREE.Mesh) {
            if (obj.geometry instanceof THREE.SphereGeometry) {
              obj.position.y = obj.position.y + Math.sin(elapsed * 2 + idx) * 0.003;
            }
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // 6. Resize Observer Setup to bind size to dynamic canvas frame securely
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];
      width = entry.contentRect.width || container.clientWidth;
      height = entry.contentRect.height || container.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handlePointerMove);
      canvas.removeEventListener('click', handleCanvasClick);
      
      // Dispose materials & geometries
      globeGeo.dispose();
      globeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      trailGeometries.forEach(g => g.dispose());
      trailMaterials.forEach(m => m.dispose());
      terrainGeo.dispose();
      terrainMat.dispose();
      pinGeo.dispose();

      nodeSpheres.forEach(sphere => {
        sphere.geometry.dispose();
        if (Array.isArray(sphere.material)) {
          sphere.material.forEach(m => m.dispose());
        } else {
          sphere.material.dispose();
        }
      });
      
      renderer.dispose();
      document.body.style.cursor = 'default';
    };
  }, [activeScene]);

  return (
    <div
      id="three-renderer-parent"
      ref={containerRef}
      className="relative w-full h-[380px] md:h-[450px] rounded-2xl bg-slate-950/40 border border-slate-800/60 overflow-hidden flex items-center justify-center backdrop-blur-md shadow-inner shadow-slate-900/40 group transition-all duration-300 hover:border-slate-700/80"
    >
      {/* GLOW BACKGROUND EFFECT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

      {/* TOP LEFT LABEL */}
      <div className="absolute top-4 left-4 flex items-center gap-1.5 pointer-events-none select-none">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
          Dynamic 3D Simulation Engine • {activeScene.toUpperCase()}
        </span>
      </div>

      {/* CENTER STAGE CANVAS */}
      <canvas id="portfolio-3d-webgl-canvas" ref={canvasRef} className="w-full h-full block touch-none" />

      {/* HOVER TOOLTIP OVERLAY */}
      {hoveredNodeName && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/95 border border-emerald-500/30 px-3 py-1.5 rounded-lg pointer-events-none animate-fade-in shadow-xl backdrop-blur-md flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-slate-100 font-medium tracking-wide">
            {hoveredNodeName}
          </span>
        </div>
      )}

      {/* FOOTER INSTRUCTIONS OVERLAY */}
      <div className="absolute bottom-3 right-4 font-mono text-[10px] text-slate-500 flex items-center gap-2 pointer-events-none select-none">
        <span>🖱️ Click nodes to filter data metrics</span>
      </div>
    </div>
  );
}
