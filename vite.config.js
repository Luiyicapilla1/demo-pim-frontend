import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  let target = "http://127.0.0.1:8080";
  try {
    if (env.VITE_PIM_GRAPHQL_URL) {
      target = new URL(env.VITE_PIM_GRAPHQL_URL).origin;
    }
  } catch {
    // default catch
  }

  return {
    plugins: [react()],
    server: {
      port: 5173,
      open: true,
      proxy: {
        "/pim-proxy": {
          target,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/pim-proxy/, ""),
        },
      },
    },
  };
});
