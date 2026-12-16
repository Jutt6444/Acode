import PathModule from "utils/Path";
import UriModule from "utils/Uri";
import UrlModule from "utils/Url";
import { test } from "vitest";
import { FILE_PATHS, URLS } from "./fixtures.js";

// Local bindings, so the loops do not go through the module runner's export
// getters on every call.
const Path = PathModule;
const Uri = UriModule;
const Url = UrlModule;

// Path and URL helpers run for every entry the file browser lists and for
// every file operation on local, SAF (content://), FTP and SFTP storage.
test("Url", async ({ bench }) => {
	await bench("basename + dirname + extname", () => {
		for (const url of URLS) {
			Url.basename(url);
			Url.dirname(url);
			Url.extname(url);
		}
	}).run();

	await bench("join", () => {
		for (const url of URLS) {
			Url.join(url, "..", "assets", "images/logo.png");
		}
	}).run();

	const remoteUrls = URLS.filter((url) => /^(s?ftp|https?):/.test(url));
	await bench("decodeUrl + formate", () => {
		for (const url of remoteUrls) {
			const { pathname, ...parts } = Url.decodeUrl(url);
			Url.formate({ ...parts, protocol: Url.getProtocol(url), path: pathname });
		}
	}).run();

	await bench("pathname + hidePassword", () => {
		for (const url of URLS) {
			Url.pathname(url);
			Url.hidePassword(url);
		}
	}).run();
});

test("Uri", async ({ bench }) => {
	const contentUris = URLS.filter((url) => url.startsWith("content://"));

	await bench("parse + format", () => {
		for (const uri of contentUris) {
			Uri.format(Uri.parse(uri));
		}
	}).run();

	await bench("getVirtualAddress", () => {
		for (const uri of contentUris) Uri.getVirtualAddress(uri);
	}).run();
});

test("Path", async ({ bench }) => {
	await bench("normalize + resolve", () => {
		for (const path of FILE_PATHS) {
			Path.normalize(`/storage/emulated/0/./project/../project/${path}`);
			Path.resolve("/storage/emulated/0/project", path, "../sibling");
		}
	}).run();

	await bench("parse + convertToRelative", () => {
		for (const path of FILE_PATHS) {
			Path.parse(`/project/${path}`);
			Path.convertToRelative("/project/src/components", `/project/${path}`);
		}
	}).run();
});
