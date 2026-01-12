import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    outDir: "dist",
    sourcemap: true
  }
});

// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig({
//   plugins: [react()],
//   build: {
//     outDir: "../server/dist/client", // Output inside server folder for serving
//     emptyOutDir: true,
//     sourcemap: false
//   },
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src")
//     }
//   }
// });
