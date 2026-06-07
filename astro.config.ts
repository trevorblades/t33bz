import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import astroTypesafeRoutes from "astro-typesafe-routes";

export default defineConfig({
  integrations: [astroTypesafeRoutes()],
  vite: {
    plugins: [tailwindcss()],
  },
});
