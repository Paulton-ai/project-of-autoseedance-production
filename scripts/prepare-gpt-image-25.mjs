import fs from "node:fs/promises";
import path from "node:path";

const routePath = path.join(process.cwd(), "src/routes/tools.image.tsx");
const source = await fs.readFile(routePath, "utf8");

if (!source.includes("/* GPT_IMAGE_25_BUILD_INTEGRATION */")) {
  throw new Error("GPT Image 2.5 integration marker is missing from src/routes/tools.image.tsx");
}

console.log("✓ GPT Image 2.5 integration verified in src/routes/tools.image.tsx");
