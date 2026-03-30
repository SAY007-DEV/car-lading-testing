import React, { useRef, useEffect, useLayoutEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Float, MeshDistortMaterial } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// Mock Car Component
const FuturisticCar = () => {
    const group = useRef<THREE.Group>(null);
    const { scene, camera } = useThree();

    useLayoutEffect(() => {
        // Setup ScrollTrigger animations for the car model
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".app-container",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            }
        });

        // 1. Performance Section: Move left, rotate side
        tl.to(group.current!.position, { x: 2, z: -2, y: 0.5 }, 0);
        tl.to(group.current!.rotation, { y: Math.PI / 4, x: -0.1 }, 0);

        // 2. Design Section: Show back/top details
        tl.to(group.current!.position, { x: 0, z: 1, y: 0 }, 1);
        tl.to(group.current!.rotation, { y: Math.PI * 1.5, x: 0.5 }, 1);

        // 3. Tech Section: Wireframe / dissolve effect mock (just rotation here)
        tl.to(group.current!.position, { x: -2, z: -1, y: 0 }, 2);
        tl.to(group.current!.rotation, { y: Math.PI * 2, x: 0 }, 2);

        // 4. Interior / Close up
        tl.to(camera.position, { z: 2, y: 0.5, x: 0 }, 3);

        return () => {
            tl.kill();
        };
    }, [scene, camera]);

    useFrame((state) => {
        // Add subtle idle floating/breathing animation
        const t = state.clock.getElapsedTime();
        if (group.current) {
            group.current.position.y += Math.sin(t) * 0.002;
        }
    });

    return (
        <group ref={group}>
            <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                {/* Main Body */}
                <mesh castShadow position={[0, 0.4, 0]}>
                    <boxGeometry args={[1.5, 0.4, 3.5]} />
                    <meshPhysicalMaterial
                        color="#111"
                        metalness={0.9}
                        roughness={0.1}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                    />
                </mesh>

                {/* Cabin */}
                <mesh castShadow position={[0, 0.8, -0.2]}>
                    <boxGeometry args={[1.2, 0.4, 1.8]} />
                    <meshPhysicalMaterial
                        color="#111"
                        metalness={0.9}
                        roughness={0}
                        transmission={0.9}
                        opacity={1}
                        transparent
                        ior={1.5}
                    />
                </mesh>

                {/* Wheels */}
                {[-0.8, 0.8].map((x) =>
                    [-1.2, 1.2].map((z) => (
                        <mesh key={`wheel-${x}-${z}`} castShadow position={[x, 0.2, z]} rotation={[0, 0, Math.PI / 2]}>
                            <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
                            <meshStandardMaterial color="#050505" />
                        </mesh>
                    ))
                )}

                {/* Neon Accents / Headlights */}
                <mesh position={[0, 0.4, 1.76]}>
                    <boxGeometry args={[1.4, 0.05, 0.1]} />
                    <meshBasicMaterial color="#00ffcc" />
                </mesh>

                {/* Taillights */}
                <mesh position={[0, 0.5, -1.76]}>
                    <boxGeometry args={[1.4, 0.05, 0.1]} />
                    <meshBasicMaterial color="#ff0044" />
                </mesh>
            </Float>
        </group>
    );
};

const Effects = () => {
    return (
        <>
            <color attach="background" args={['#050505']} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} penumbra={1} intensity={2} color="#00ffcc" />
            <spotLight position={[-10, 10, -10]} penumbra={1} intensity={2} color="#ff0044" />
            <Environment preset="city" />
            <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={10} blur={2} far={4} />
        </>
    );
};

function App() {
    const mainRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Reveal animations for text on scroll
        const sections = document.querySelectorAll('.section');
        sections.forEach((section) => {
            gsap.fromTo(
                section.children,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 70%",
                    }
                }
            );
        });
    }, []);

    return (
        <div className="app-container" ref={mainRef}>
            {/* 3D Canvas fixed in background */}
            <div className="canvas-container">
                <Canvas camera={{ position: [4, 2, 6], fov: 45 }}>
                    <Effects />
                    <FuturisticCar />
                </Canvas>
            </div>

            <header className="nav-header">
                <div className="logo">AURA V1</div>
                <div className="menu-icon">
                    <span style={{ width: '100%' }}></span>
                    <span style={{ width: '80%' }}></span>
                    <span style={{ width: '100%' }}></span>
                </div>
            </header>

            {/* Sections for ScrollTrigger */}
            <section className="section" style={{ minHeight: '100vh', padding: '15vw 5vw' }}>
                <h1 style={{ marginTop: '10vh' }}>Experience<br />The Future<br />Of Driving.</h1>
                <p className="hero-subtitle">Aerodynamic perfection meets next-gen autonomy in our most advanced vehicle ever constructed.</p>

                <div className="scroll-indicator">
                    <span>Scroll to explore</span>
                    <div className="scroll-line"></div>
                </div>
            </section>

            <section className="section right-align" style={{ minHeight: '150vh' }}>
                <h2>Unrivaled Performance</h2>
                <p className="hero-subtitle" style={{ textAlign: 'right' }}>Engineered for ultimate velocity and minimal resistance.</p>

                <div className="stats-grid" style={{ alignSelf: 'flex-end', textAlign: 'right' }}>
                    <div className="stat-box">
                        <div className="stat-value">1.9s</div>
                        <div className="stat-label">0-60 MPH</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-value">1200</div>
                        <div className="stat-label">Horsepower</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-value">250+</div>
                        <div className="stat-label">Top Speed</div>
                    </div>
                </div>
            </section>

            <section className="section" style={{ minHeight: '150vh' }}>
                <h2>Sculpted by Wind</h2>
                <p className="hero-subtitle">Every curve and edge is calculated to reduce drag coefficient down to 0.19cd.</p>

                <ul className="feature-list" style={{ maxWidth: '400px' }}>
                    <li>Adaptive Aero Wings</li>
                    <li>Carbon Fiber Monocoque</li>
                    <li>Hollow-spoke Magnesium Wheels</li>
                </ul>
            </section>

            <section className="section right-align" style={{ minHeight: '150vh' }}>
                <h2>Sentient Tech</h2>
                <p className="hero-subtitle" style={{ textAlign: 'right' }}>An AI that learns your driving habits, preemptively adjusting suspension and power distribution.</p>
            </section>

            <section className="section" style={{ minHeight: '100vh', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <h2 style={{ fontSize: '5rem', marginBottom: '2rem' }}>Ready to Take the Wheel?</h2>
                <button className="btn">Book a Test Drive</button>
            </section>
        </div>
    );
}

export default App;
