import { colorRegex } from "utils/color/regex";
import { test } from "vitest";
import { cssSource } from "./fixtures.js";

const CSS_TEXT = cssSource(200);

// The scan colorView runs over the visible text to find color literals.
test("color", async ({ bench }) => {
	await bench("find colors in stylesheet", () => {
		const matcher = new RegExp(colorRegex.anyGlobal);
		let count = 0;
		while (matcher.exec(CSS_TEXT)) count++;
		return count;
	}).run();
});
