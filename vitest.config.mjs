import path from "node:path";
import { fileURLToPath } from "node:url";
import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, "src");

export default defineConfig({
	plugins: [codspeedPlugin()],
	resolve: {
		alias: [
			// Mirror the bundler setup, where `src/` is a module root.
			{ find: /^(cm|utils|lib)\//, replacement: `${src}/$1/` },
		],
	},
	test: {
		environment: "jsdom",
		benchmark: {
			include: ["bench/**/*.bench.{js,ts}"],
		},
	},
});
