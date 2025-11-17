import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Stage } from "@react-three/drei";
import { Suspense, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, AlertCircle } from "lucide-react";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

interface ModelViewerProps {
  modelUrl: string;
}

function Model({ url }: { url: string }) {
  const [error, setError] = useState<string | null>(null);
  
  try {
    const isObj = url.toLowerCase().endsWith('.obj');
    const isGltf = url.toLowerCase().endsWith('.gltf') || url.toLowerCase().endsWith('.glb');
    
    if (isObj) {
      const obj = useLoader(OBJLoader, url);
      return <primitive object={obj} />;
    } else if (isGltf) {
      const gltf = useLoader(GLTFLoader, url);
      return <primitive object={gltf.scene} />;
    } else {
      throw new Error("Unsupported file format. Please use .obj, .gltf, or .glb files.");
    }
  } catch (err) {
    console.error("Failed to load 3D model:", err);
    return null;
  }
}

const ModelViewer = ({ modelUrl }: ModelViewerProps) => {
  const [loadError, setLoadError] = useState(false);

  return (
    <Card className="w-full">
      <CardContent className="p-0">
        {loadError ? (
          <div className="w-full h-[500px] rounded-lg flex items-center justify-center bg-muted/50">
            <div className="text-center space-y-4 px-4">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
              <div>
                <p className="font-semibold text-lg">Unable to Load 3D Model</p>
                <p className="text-sm text-muted-foreground mt-2">
                  The 3D model file could not be loaded. This may be due to network issues or file format problems.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-[500px] rounded-lg overflow-hidden bg-background">
            <Canvas 
              camera={{ position: [0, 0, 5], fov: 50 }}
              onCreated={({ gl }) => {
                gl.setClearColor('#000000', 0);
              }}
            >
              <Suspense
                fallback={
                  <mesh>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="gray" />
                  </mesh>
                }
              >
                <Stage environment="city" intensity={0.5}>
                  <ErrorBoundary onError={() => setLoadError(true)}>
                    <Model url={modelUrl} />
                  </ErrorBoundary>
                </Stage>
              </Suspense>
              <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
            </Canvas>
          </div>
        )}
        <div className="p-4 bg-muted/50 text-center">
          <p className="text-sm text-muted-foreground">
            Click and drag to rotate • Scroll to zoom • Right-click to pan
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Error boundary component for Three.js errors
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("3D Model Error:", error);
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const LoadingFallback = () => (
  <Card className="w-full">
    <CardContent className="p-0">
      <div className="w-full h-[500px] rounded-lg flex items-center justify-center bg-muted/50">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading 3D model...</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

import React from "react";

export { ModelViewer, LoadingFallback };
