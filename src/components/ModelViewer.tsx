import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface ModelViewerProps {
  modelUrl: string;
}

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

const ModelViewer = ({ modelUrl }: ModelViewerProps) => {
  return (
    <Card className="w-full">
      <CardContent className="p-0">
        <div className="w-full h-[500px] rounded-lg overflow-hidden bg-background">
          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <Suspense
              fallback={
                <mesh>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="gray" />
                </mesh>
              }
            >
              <Stage environment="city" intensity={0.5}>
                <Model url={modelUrl} />
              </Stage>
            </Suspense>
            <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
          </Canvas>
        </div>
        <div className="p-4 bg-muted/50 text-center">
          <p className="text-sm text-muted-foreground">
            Click and drag to rotate • Scroll to zoom • Right-click to pan
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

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

export { ModelViewer, LoadingFallback };
