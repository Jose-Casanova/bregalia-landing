import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Mismas tipografías y colores que bregalia.es. Las fuentes van incluidas en public/fonts
// para que el render no dependa de internet.
export const heading = "Outfit";
export const body = "Inter";

for (const w of ["500", "600", "700"]) {
    loadFont({ family: heading, url: staticFile(`fonts/outfit-latin-${w}-normal.woff2`), weight: w });
}
for (const w of ["400", "500", "600"]) {
    loadFont({ family: body, url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: w });
}

export const C = {
    primary: "#93278f",
    secondary: "#678e9b",
    amber: "#F59E0B",
    ink: "#0f172a",
    muted: "#64748b",
    line: "#e2e8f0",
    paper: "#f7f5f8",
};
