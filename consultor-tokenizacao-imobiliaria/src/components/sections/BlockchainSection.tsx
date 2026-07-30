"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function Nodes() {
  const group = useRef<THREE.Group>(null);
  
  // Create random nodes
  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 30; i++) {
      temp.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        )
      );
    }
    return temp;
  }, []);

  // Create connections based on distance
  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 4) {
          lines.push([nodes[i], nodes[j]]);
        }
      }
    }
    return lines;
  }, [nodes]);

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.001;
      group.current.rotation.x += 0.0005;
    }
  });

  return (
    <group ref={group}>
      {nodes.map((pos, i) => (
        <Sphere key={i} position={pos} args={[0.1, 16, 16]}>
          <meshBasicMaterial color="#e5e2e1" />
        </Sphere>
      ))}
      {connections.map((line, i) => (
        <Line
          key={i}
          points={line.map((v) => [v.x, v.y, v.z] as [number, number, number])}
          color="#8e9192"
          lineWidth={1}
          opacity={0.3}
          transparent
        />
      ))}
    </group>
  );
}

export function BlockchainSection() {
  return (
    <section id="tecnologia" className="py-24 bg-surface-container relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <fog attach="fog" args={["#122131", 10, 25]} />
          <ambientLight intensity={0.5} />
          <Nodes />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px] relative z-10 pointer-events-none">
        <div className="max-w-xl bg-surface/80 backdrop-blur-md p-8 rounded-xl border border-surface-bright/50 shadow-2xl pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-headline-md text-on-surface mb-4">
              Tecnologia <span className="text-outline">EstateChain</span>
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              Nossa infraestrutura utiliza contratos inteligentes em redes Ethereum e Polygon para garantir imutabilidade e transparência aos registros de propriedade. 
              <br /><br />
              Cada elo na corrente representa uma fração do ativo imobiliário, validado de forma descentralizada.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-outline" />
                <span className="text-sm font-sans text-on-surface">Auditoria em tempo real</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-outline" />
                <span className="text-sm font-sans text-on-surface">Fracionamento escalável</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-outline" />
                <span className="text-sm font-sans text-on-surface">Conformidade Regulatória nativa</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
