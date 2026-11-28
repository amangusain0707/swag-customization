
import { ContactShadows } from "@react-three/drei";

const Backdrop = () => {
  return (
    <ContactShadows
      position={[0, -0.8, 0]}
      opacity={0.25}
      scale={5}
      blur={2}
      far={4}
      resolution={512}
      color="#000000"
    />
  );
};

export default Backdrop;
