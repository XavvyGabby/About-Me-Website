import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import galeaUrl from "../assets/galea.glb";

// "Roman Helmet" by vojtechrucker (Sketchfab), CC BY 4.0 — credited in the footer.
// Compressed with gltf-transform (meshopt, which drei's useGLTF decodes without a CDN).
const CREST = "Material_punk.001";
const EDGE_ANGLE = 6; // degrees between faces before an edge is drawn: lower = denser wireframe
const FROM = -30; // rotation (degrees) at the top of the timeline...
const TO = 110; // ...and at the bottom

function Helmet({ progress, colors, readout }) {
  const { scene } = useGLTF(galeaUrl);

  // Bake each mesh into world space, centre the whole helmet on the origin (so it spins in place)
  // and keep only the sharp edges, so it draws as line art.
  const parts = useMemo(() => {
    scene.updateMatrixWorld(true);
    const meshes = [];
    const box = new THREE.Box3();
    scene.traverse((o) => {
      if (!o.isMesh) return;
      const geometry = o.geometry.clone().applyMatrix4(o.matrixWorld);
      geometry.computeBoundingBox();
      box.union(geometry.boundingBox);
      meshes.push({ geometry, crest: o.material?.name === CREST });
    });
    const centre = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const out = meshes.map((m) => {
      m.geometry.translate(-centre.x, -centre.y, -centre.z);
      return { ...m, edges: new THREE.EdgesGeometry(m.geometry, EDGE_ANGLE) };
    });
    return { out, scale: 20 / Math.max(size.x, size.y, size.z) };
  }, [scene]);

  const ref = useRef(null);
  useFrame((_, delta) => {
    const target = THREE.MathUtils.degToRad(FROM + progress.get() * (TO - FROM));
    const g = ref.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target, 5, delta);
    if (readout.current) readout.current.textContent = `Rot Y ${Math.round(THREE.MathUtils.radToDeg(g.rotation.y))}°`;
  });

  return (
    <group ref={ref} rotation-y={THREE.MathUtils.degToRad(FROM)}>
      <group scale={parts.scale}>
        {parts.out.map((p, i) => (
          <group key={i}>
            {/* Solid fill hides the lines on the far side. */}
            <mesh geometry={p.geometry}>
              <meshLambertMaterial color={colors.fill} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
            </mesh>
            <lineSegments geometry={p.edges}>
              <lineBasicMaterial color={p.crest ? "#FF3D00" : colors.line} />
            </lineSegments>
          </group>
        ))}
      </group>
    </group>
  );
}

// `fov` frames it: smaller = bigger helmet (the phone strip uses a tighter shot).
export default function Galea({ progress, dark, active, readout, fov = 30 }) {
  const colors = dark ? { line: "#F2F1EC", fill: "#242424" } : { line: "#0B0B0B", fill: "#E6E4DC" };
  return (
    <Canvas camera={{ position: [0, 0, 60], fov }} dpr={[1, 2]} frameloop={active ? "always" : "never"}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[20, 30, 40]} intensity={1.6} />
      <Helmet progress={progress} colors={colors} readout={readout} />
    </Canvas>
  );
}
