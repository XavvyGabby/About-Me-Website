import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { mesh } from "topojson-client";
import world from "world-atlas/countries-110m.json";

const rad = Math.PI / 180;
const AKL = [174.7633, -36.8485];
// Start facing the western Pacific so New Zealand and Australia are in front.
const VIEW = { lon: 152, lat: -22 };

// lon/lat (degrees) -> point on a sphere; lon 0 faces the camera (+z).
function toXYZ([lon, lat], r = 1) {
  const p = lat * rad;
  const l = lon * rad;
  return [r * Math.cos(p) * Math.sin(l), r * Math.sin(p), r * Math.cos(p) * Math.cos(l)];
}

// Polylines (arrays of [lon, lat]) -> one flat array of line-segment pairs.
function segments(lines, r) {
  const out = [];
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) out.push(...toXYZ(line[i - 1], r), ...toXYZ(line[i], r));
  }
  return new Float32Array(out);
}

const range = (a, b, step) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);

function Lines({ positions, color, opacity }) {
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

function Marker() {
  const ring = useRef(null);
  const [x, y, z] = toXYZ(AKL, 1.005);
  const normal = new THREE.Vector3(x, y, z);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime % 1.6) / 1.6; // pulse every 1.6 s
    ring.current.scale.setScalar(1 + t * 1.6);
    ring.current.material.opacity = 1 - t;
  });
  return (
    <group position={[x, y, z]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal)}>
      <mesh>
        <circleGeometry args={[0.022, 24]} />
        <meshBasicMaterial color="#FF3D00" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.03, 0.038, 32]} />
        <meshBasicMaterial color="#FF3D00" transparent />
      </mesh>
    </group>
  );
}

// One full turn that eases to a stop on the starting view (phones), then no more frames.
function SpinOnce({ run, children }) {
  const ref = useRef(null);
  const t = useRef(0);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (run) invalidate();
  }, [run, invalidate]);
  useFrame((state, delta) => {
    if (!run || t.current >= 1) return;
    t.current = Math.min(1, t.current + delta / 3.5);
    ref.current.rotation.y = (1 - t.current) ** 3 * -Math.PI * 2;
    state.invalidate();
  });
  return <group ref={ref}>{children}</group>;
}

function Earth({ line, fill, spin }) {
  const { borders, graticule } = useMemo(() => {
    const geo = mesh(world, world.objects.countries); // coastlines + borders, each drawn once
    const meridians = range(-180, 150, 30).map((lon) => range(-90, 90, 3).map((lat) => [lon, lat]));
    const parallels = range(-60, 60, 30).map((lat) => range(-180, 180, 3).map((lon) => [lon, lat]));
    return { borders: segments(geo.coordinates, 1.002), graticule: segments([...meridians, ...parallels], 1.001) };
  }, []);
  const orbit = useMemo(() => range(0, 360, 3).map((d) => [Math.cos(d * rad) * 1.28, 0, Math.sin(d * rad) * 1.28]), []);

  return (
    <group rotation-x={VIEW.lat * rad}>
      <SpinOnce run={spin}>
        <group rotation-y={-VIEW.lon * rad}>
          {/* Solid fill hides the lines on the far side. */}
          <mesh>
            <sphereGeometry args={[1, 64, 32]} />
            <meshBasicMaterial color={fill} />
          </mesh>
          <Lines positions={graticule} color={line} opacity={0.28} />
          <Lines positions={borders} color={line} opacity={0.9} />
          <Marker />
        </group>
      </SpinOnce>
      <group rotation={[10 * rad, 0, -18 * rad]}>
        <Line points={orbit} color="#FF3D00" lineWidth={1.5} dashed dashSize={0.06} gapSize={0.08} />
      </group>
    </group>
  );
}

// Wireframe globe with country borders and a pulsing marker on Auckland. Spins slowly and can be
// dragged on desktop; turns once on phones (dragging would fight page scrolling); still with
// reduced motion.
export default function Globe({ dark, interactive, spin, active }) {
  const line = dark ? "#F2F1EC" : "#0B0B0B";
  const fill = dark ? "#0B0B0B" : "#F2F1EC";
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 40 }} dpr={[1, 2]} frameloop={active && interactive ? "always" : "demand"}>
      <Earth line={line} fill={fill} spin={spin && active} />
      <OrbitControls
        enabled={interactive}
        enableZoom={false}
        enablePan={false}
        autoRotate={interactive}
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 2 - 0.6}
        maxPolarAngle={Math.PI / 2 + 0.6}
      />
    </Canvas>
  );
}
