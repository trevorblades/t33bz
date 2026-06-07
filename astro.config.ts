import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import astroTypesafeRoutes from "astro-typesafe-routes";

export default defineConfig({
  vite: {
    plugins: [tailwindcss(), astroTypesafeRoutes()],
  },
});
