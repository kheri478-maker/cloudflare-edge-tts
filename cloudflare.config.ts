import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "c7b646f1d2f3dbd5a600a2aaf483dd39",
  worker: {
    name: "cloudflare-edge-tts",
    compatibilityDate: "2026-04-10",
    entrypoint: "src/index.ts",
    workersDev: true,
  },
});
