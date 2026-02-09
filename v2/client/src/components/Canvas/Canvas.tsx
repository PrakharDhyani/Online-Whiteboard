import { useRef } from "react";

function Canvas() : JSX.Element {
    const CanvasRef = useRef<HTMLCanvasElement | null > (null);
  return (
    <Canvas ref={CanvasRef} />
  );
}