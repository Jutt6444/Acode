import "cm/supportedModes";
import { getModeForPath } from "cm/modelist";
import { test } from "vitest";
import { FILE_PATHS } from "./fixtures.js";

// getModeForPath runs every time a file is opened, restored or shown in the
// file browser, with every language from @codemirror/language-data registered.
test("modelist", async ({ bench }) => {
	await bench("getModeForPath", () => {
		for (const path of FILE_PATHS) getModeForPath(path);
	}).run();
});
