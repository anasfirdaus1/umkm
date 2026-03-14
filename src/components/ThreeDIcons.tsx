import { Canvas } from "@react-three/fiber";
import { Float, PresentationControls, Text } from "@react-three/drei";

export function DibuatPagiIcon() {
    return (
        <div className="w-16 h-16 absolute top-0 left-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[2, 2, 2]} intensity={2} color="#81B29A" />
                <PresentationControls global rotation={[0.13, 0.1, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]}>
                    <Float rotationIntensity={2} floatIntensity={2} speed={3}>
                        <Text fontSize={2.5}>🌅</Text>
                    </Float>
                </PresentationControls>
            </Canvas>
        </div>
    );
}

export function BahanPremiumIcon() {
    return (
        <div className="w-16 h-16 absolute top-0 left-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[2, 2, 2]} intensity={2} color="#F2CC8F" />
                <PresentationControls global rotation={[0.13, 0.1, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]}>
                    <Float rotationIntensity={2} floatIntensity={2} speed={3}>
                        <Text fontSize={2.5}>💎</Text>
                    </Float>
                </PresentationControls>
            </Canvas>
        </div>
    );
}

export function RasaKonsistenIcon() {
    return (
        <div className="w-16 h-16 absolute top-0 left-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[2, 2, 2]} intensity={2} color="#E07A5F" />
                <PresentationControls global rotation={[0.13, 0.1, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]}>
                    <Float rotationIntensity={3} floatIntensity={2} speed={4}>
                        <Text fontSize={2.5}>❤️</Text>
                    </Float>
                </PresentationControls>
            </Canvas>
        </div>
    );
}

export function CustomAcaraIcon() {
    return (
        <div className="w-16 h-16 absolute top-0 left-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[2, 2, 2]} intensity={2} color="#2D3748" />
                <PresentationControls global rotation={[0.13, 0.1, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]}>
                    <Float rotationIntensity={3} floatIntensity={2} speed={3}>
                        <Text fontSize={2.5}>🎁</Text>
                    </Float>
                </PresentationControls>
            </Canvas>
        </div>
    );
}
