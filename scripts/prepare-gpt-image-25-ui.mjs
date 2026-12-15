import fs from "node:fs/promises";
import path from "node:path";

const routePath = path.join(process.cwd(), "src/routes/tools.image.tsx");
const source = await fs.readFile(routePath, "utf8");

if (!source.includes("flex min-w-0 w-full items-center gap-3 pr-2")) {
  throw new Error("GPT Image 2.5 single-row model selector is missing from src/routes/tools.image.tsx");
}

console.log("✓ GPT Image 2.5 single-row model selector verified in src/routes/tools.image.tsx");
