import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// base "./" makes the built site work from any address
// (for example https://username.github.io/my-portfolio/)
export default defineConfig({ base: "./", plugins: [react(), viteSingleFile()] });
