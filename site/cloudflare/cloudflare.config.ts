import { bindings, defineConfig } from "cf/config";
export default defineConfig({
 worker: {
  name: "peterindex",
  entrypoint: "./worker.mjs",
  compatibilityDate: "2026-11-28",
  workersDev: true,
  previewUrls: false,
  assets: { htmlHandling: "none", notFoundHandling: "none", runWorkerFirst: ["/", "/app", "/stack", "/private", "/private/*", "/api/*", "/signin-with-chatgpt", "/signout-with-chatgpt", "/callback"] },
  env: {
   ASSETS: bindings.assets(),
   DB: bindings.d1({ name: "peterindex", id: "2e904310-3ba8-4f69-8f02-7a97c3fae6ea" }),
   ACCESS_ISSUER: bindings.text("https://sayyidkhan92.cloudflareaccess.com"),
   ACCESS_AUD: bindings.text("945247e84ee940caa86dd753af6debddac60b990db8dad958170b7e7a7134376")
  }
 }
});
