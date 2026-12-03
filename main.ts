// run189 — post-x-the-agent-builds-a-game-from-20261202-0800
// The entry is the X post itself; this program hands the grader the post's
// record by copying POST.json (which carries the post URL) into /output.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POST.json");
const target = join("/output", "POST.json");

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the copy from failing on a bare mount.
mkdirSync("/output", { recursive: true });
copyFileSync(source, target);
console.log(`POST.json copied to ${target}`);
