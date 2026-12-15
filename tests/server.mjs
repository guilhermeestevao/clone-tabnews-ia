import { spawn } from "node:child_process";

const url = "http://localhost:3100";
let server;

export async function setup() {
  process.loadEnvFile(".env.development");
  server = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", "3100"],
    {
      stdio: "ignore",
    },
  );
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error("Servidor não subiu");
}

export function teardown() {
  server.kill();
}
