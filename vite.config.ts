import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shellMFE",
      remotes: {
        authMFE: "https://anupsubedi.github.io/auth-mfe/assets/remoteEntry.js",
        productsMFE:
          "https://anupsubedi.github.io/products-mfe/assets/remoteEntry.js",
      },
      shared: [
        "react",
        "react-dom",
        "react-router-dom",
        "i18next",
        "react-i18next",
        "react-toastify",
      ],
    }),
  ],
  base: "/shell-mfe/",
  server: { port: 3000 },
  build: {
    target: "esnext",
  },
});
