
import { Center, Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Backdrop from "./Backdrop";
import CameraRig from "./CameraRig";
import Shirt from "./Shirt";

const CanvasModel = () => {
  return (
    <Canvas
      shadows
      className="w-full max-w-full h-full transition-all ease-in"
      camera={{ position: [0, 0, 0], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <ambientLight intensity={0.5} />

      <Environment preset="city" />

      {/* Background shadow remains outside the rotating group */}
      <Backdrop />

      {/* Only the shirt rotates with the mouse */}
      <CameraRig>
        <Center>
          <Shirt />
        </Center>
      </CameraRig>
    </Canvas>
  );
};

export default CanvasModel;
