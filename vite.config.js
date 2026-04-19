import { defineConfig } from "vite";
import { glob } from "glob";
import injectHTML from "vite-plugin-html-inject";
import FullReload from "vite-plugin-full-reload";

export default defineConfig({
  root: "src", // Кажемо Vite, що шукати файли треба в папці src
  build: {
    rollupOptions: {
      input: glob.sync("./src/*.html"), // Автоматично збирає всі HTML файли
    },
    outDir: "../dist", // Куди класти готовий проєкт (на рівень вище від src)
    emptyOutDir: true, // Чистити папку dist перед збіркою
  },
  plugins: [
    injectHTML(),
    FullReload(["./src/**/**.html"]), // Перезавантаження при зміні частин HTML
  ],
});
