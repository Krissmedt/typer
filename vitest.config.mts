import { defineConfig } from 'vitest/config';
import tsconfigPaths from "vite-tsconfig-paths";
import deno from "@deno/vite-plugin";

export default defineConfig({
	plugins: [deno(), tsconfigPaths()],
	test: {
		globals: true,
	},
});