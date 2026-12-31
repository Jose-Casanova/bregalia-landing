import { Composition } from "remotion";
import { Presentacion } from "./Presentacion";
import { FPS, TOTAL_FRAMES } from "./config";

export const RemotionRoot = () => (
    <Composition
        id="Presentacion"
        component={Presentacion}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
    />
);
