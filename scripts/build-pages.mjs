// Builds the static version for GitHub Pages, where the site lives under /Animated-site-with-GSAP.
import { spawnSync } from "node:child_process";
import { copyFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, sep } from "node:path";

const { status } = spawnSync("npx next build", {
  shell: true,
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_BASE_PATH: "/Animated-site-with-GSAP" },
});
if (status !== 0) process.exit(status ?? 1);

// Without this file GitHub Pages leaves out folders that start with an underscore, such as _next.
writeFileSync("out/.nojekyll", "");

// On Windows the export writes "__next.team/__PAGE__.txt", but the browser asks for "__next.team.__PAGE__.txt".
for (const file of readdirSync("out", { recursive: true })) {
  const folder = dirname(file).split(sep).pop();
  if (file.endsWith(`${sep}__PAGE__.txt`) && folder.startsWith("__next.")) {
    copyFileSync(join("out", file), join("out", `${dirname(file)}.__PAGE__.txt`));
  }
}
