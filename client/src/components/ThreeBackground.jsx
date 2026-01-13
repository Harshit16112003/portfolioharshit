import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Trail } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

const Stars = (props) => {
    const ref = useRef();
    // Expanded radius to 50 to cover the whole background, not just a small sphere
    const [sphere] = useState(() => random.inSphere(new Float32Array(6000), { radius: 50 }));

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 15;
        ref.current.rotation.y -= delta / 20;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.05} // Slightly larger stars
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const Planet = ({ position, size, color, wireframe = true, speed = 1 }) => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.2 * speed;
        meshRef.current.rotation.x += delta * 0.1 * speed;
    });

    return (
        <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
            <meshStandardMaterial color={color} wireframe={wireframe} transparent opacity={0.3} />
        </Sphere>
    );
};

const Comet = () => {
    const cometRef = useRef();

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * 0.5;
        // Orbit logic around the main planet
        cometRef.current.position.x = Math.sin(t) * 1.5 + 2; // Offset to orbit the right planet
        cometRef.current.position.z = Math.cos(t) * 1.5;
        cometRef.current.position.y = Math.sin(t) * 0.5;
    });

    return (
        <mesh ref={cometRef}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshBasicMaterial color="#FF003C" />
            <Trail width={2} length={8} color="#FF003C" attenuation={(t) => t * t}>
                <mesh />
            </Trail>
        </mesh>
    );
};

const FloatingShapes = ({ count = 100 }) => { // Increased count
    const meshRef = useRef();
    const [dummy] = useState(() => new THREE.Object3D());
    const [particles] = useState(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            temp.push({
                // Wider distribution radius (20) to fill screens
                position: [random.inSphere(new Float32Array(3), { radius: 20 })[0], random.inSphere(new Float32Array(3), { radius: 20 })[1], random.inSphere(new Float32Array(3), { radius: 20 })[2]],
                rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
                speed: Math.random() * 0.5 + 0.2,
                dir: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]
            });
        }
        return temp;
    });

    useFrame((state, delta) => {
        particles.forEach((particle, i) => {
            // Update rotation
            particle.rotation[0] += delta * 0.2;
            particle.rotation[1] += delta * 0.2;

            // Update position (drift)
            particle.position[0] += particle.dir[0] * delta * particle.speed;
            particle.position[1] += particle.dir[1] * delta * particle.speed;
            particle.position[2] += particle.dir[2] * delta * particle.speed;

            // Reset if too far (wider boundaries)
            if (Math.abs(particle.position[0]) > 15) particle.position[0] *= -1;
            if (Math.abs(particle.position[1]) > 15) particle.position[1] *= -1;
            if (Math.abs(particle.position[2]) > 15) particle.position[2] *= -1;

            dummy.position.set(particle.position[0], particle.position[1], particle.position[2]);
            dummy.rotation.set(particle.rotation[0], particle.rotation[1], particle.rotation[2]);
            dummy.scale.set(0.1, 0.1, 0.1);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#00F0FF" wireframe />
        </instancedMesh>
    );
};

const ShootingStar = () => {
    const ref = useRef();
    const [active, setActive] = useState(false);

    useFrame((state, delta) => {
        if (!active) {
            if (Math.random() < 0.005) { // Chance to spawn
                setActive(true);
                ref.current.position.set(Math.random() * 10 - 5, Math.random() * 10 - 5, -5);
            }
        } else {
            ref.current.position.x += delta * 10; // Fast movement
            ref.current.position.y -= delta * 2;
            if (ref.current.position.x > 10) setActive(false); // Reset
        }
    });

    return (
        <mesh ref={ref} visible={active}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#FFFFFF" />
            <Trail width={1.5} length={6} color="#00F0FF" attenuation={(t) => t}>
                <mesh />
            </Trail>
        </mesh>
    );
};

const ThreeBackground = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, background: '#050505' }}>
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <Stars />
                <FloatingShapes count={100} /> {/* Increased count */}
                <ShootingStar />
                <ShootingStar />
                <ShootingStar /> {/* Added one more shooting star */}

                {/* Main Cyan Tech Planet (Right) */}
                <Planet position={[2, 0, 0]} size={1.2} color="#00F0FF" speed={0.5} />

                {/* Distant Magenta Planet (Top Left) */}
                <Planet position={[-3, 2, -2]} size={0.6} color="#FF003C" speed={0.8} />

                {/* Small Purple Moon (Bottom Center) */}
                <Planet position={[-1, -2, -1]} size={0.3} color="#8b5cf6" wireframe={false} speed={1.2} />

                <Comet />
            </Canvas>
        </div>
    );
};

export default ThreeBackground;
