import { javascript } from "@codemirror/lang-javascript";
import { ensureSyntaxTree } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import indentGuides from "cm/indentGuides";
import rainbowBrackets from "cm/rainbowBrackets";
import { test } from "vitest";
import { javascriptSource } from "./fixtures.js";

const JS_DOC = javascriptSource(400); // ~10k lines

// Parse the whole document up front so the benchmarks measure Acode's
// extensions, not the incremental Lezer parse.
function parsedState(doc, extensions) {
	const state = EditorState.create({ doc, extensions });
	ensureSyntaxTree(state, state.doc.length, 1e9);
	return state;
}

function openEditor(state) {
	const parent = document.createElement("div");
	document.body.appendChild(parent);
	const view = new EditorView({ state, parent });
	return {
		view,
		close() {
			view.destroy();
			parent.remove();
		},
	};
}

const jsBase = parsedState(JS_DOC, [javascript()]);
const rainbow = rainbowBrackets();
const jsRainbow = parsedState(JS_DOC, [javascript(), rainbow]);
const jsIndentGuides = parsedState(JS_DOC, [javascript(), indentGuides()]);

test("open editor", async ({ bench }) => {
	await bench("javascript, no extensions", () => {
		openEditor(jsBase).close();
	}).run();

	await bench("javascript + rainbowBrackets", () => {
		openEditor(jsRainbow).close();
	}).run();

	await bench("javascript + indentGuides", () => {
		openEditor(jsIndentGuides).close();
	}).run();
});

// jsdom has no layout, so a real EditorView only reports a tiny viewport at the
// top of the document. buildDecorations only reads `state` and `visibleRanges`,
// so pass a phone-sized viewport (~100 lines) at a chosen scroll position.
function viewportAt(state, ratio) {
	const from = state.doc.lineAt(Math.floor(state.doc.length * ratio)).from;
	const to = Math.min(state.doc.length, from + 3000);
	return { state, visibleRanges: [{ from, to }] };
}

test("rainbowBrackets rebuild", async ({ bench }) => {
	const editor = openEditor(jsRainbow);
	const plugin = editor.view.plugin(rainbow[0]);
	const top = viewportAt(jsRainbow, 0);
	const scrolled = viewportAt(jsRainbow, 0.9);

	await bench("top of file, cold block cache", () => {
		plugin.blockCache.clear();
		plugin.buildDecorations(top);
	}).run();

	await bench("scrolled to 90%, cold block cache", () => {
		plugin.blockCache.clear();
		plugin.buildDecorations(scrolled);
	}).run();

	await bench("scrolled to 90%, warm block cache", () => {
		plugin.buildDecorations(scrolled);
	}).run();

	editor.close();
});
