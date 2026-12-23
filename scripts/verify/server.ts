import { spawn, execSync, type ChildProcess } from "node:child_process";

// Builds the site (unless skipped) and starts `next start` on a spare port.
export const PORT = Number(process.env.VERIFY_PORT ?? 3456);
export const BASE = `http://localhost:${PORT}`;

function freePort() {
  try {
    const pids = execSync(`lsof -ti tcp:${PORT}`).toString().trim();
    if (pids) execSync(`kill ${pids.split("\n").join(" ")}`);
  } catch {
    /* nothing listening */
  }
}

// dev=true runs `next dev` instead (for the dev-only ?transition= prototypes).
export async function startServer(skipBuild: boolean, dev = false): Promise<ChildProcess> {
  if (!skipBuild && !dev) {
    console.log("[verify] npm run build ...");
    execSync("npm run build", { stdio: "inherit" });
  }
  freePort();
  const proc = spawn("npx", ["next", dev ? "dev" : "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  proc.stderr?.on("data", (d) => process.stderr.write(`[next] ${d}`));
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return proc;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("next start did not come up in 60s");
}

export function stopServer(proc: ChildProcess) {
  try {
    if (proc.pid) process.kill(-proc.pid, "SIGTERM");
  } catch {
    /* already gone */
  }
  freePort();
}
