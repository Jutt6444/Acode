// Deterministic source documents, so benchmark inputs never change between runs.

const FUNCTION_TEMPLATE = (i) => `
/**
 * Handler number ${i}: "strings (with [brackets])" and // comments are ignored.
 */
export function handler${i}(options = {}) {
	const items = [${i}, ${i + 1}, ${i + 2}].map((value) => ({ value, label: \`item-\${value}\` }));
	if (options.enabled && items.length > 0) {
		for (let index = 0; index < items.length; index++) {
			const entry = items[index];
			if (entry.value % 2 === 0) {
				options.onEven?.({ entry, index, meta: { source: "handler${i}" } });
			} else {
				try {
					options.onOdd?.(entry, (err) => {
						if (err) throw new Error(\`failed: \${err.message} [\${index}]\`);
					});
				} catch (error) {
					console.error(error); /* ) ] } */
				}
			}
		}
	}
	return items.filter((item) => /[a-z]+\\(\\d\\)/.test(item.label));
}
`;

/** A JavaScript module with nested blocks, brackets, strings and comments. */
export function javascriptSource(functionCount) {
	let out = "";
	for (let i = 0; i < functionCount; i++) out += FUNCTION_TEMPLATE(i);
	return out;
}

const CSS_COLORS = [
	"#fff",
	"#1e1e1e",
	"#61afefcc",
	"rgb(255, 0, 0)",
	"rgba(10, 20, 30, 0.5)",
	"hsl(210, 50%, 40%)",
	"hsla(120, 100%, 25%, 0.8)",
	"rebeccapurple",
	"tomato",
	"transparent",
];

/** A stylesheet where most declarations hold a color value. */
export function cssSource(ruleCount) {
	let out = "";
	for (let i = 0; i < ruleCount; i++) {
		const a = CSS_COLORS[i % CSS_COLORS.length];
		const b = CSS_COLORS[(i * 3 + 1) % CSS_COLORS.length];
		out += `.component-${i} > .child:hover {
	color: ${a};
	background: linear-gradient(90deg, ${b} 0%, ${a} 100%);
	border: 1px solid ${b};
	margin: ${i % 7}px auto;
	box-shadow: 0 0 4px ${a};
}
`;
	}
	return out;
}

/** File paths like the ones a project tree or the "open file" flow resolves. */
export const FILE_PATHS = [
	"src/main.js",
	"src/components/App.tsx",
	"src/styles/main.scss",
	"index.html",
	"README.md",
	"package.json",
	"Dockerfile",
	"Makefile",
	"CMakeLists.txt",
	"docs/guide.rst",
	"server/app.py",
	"server/models/user.rb",
	"cmd/main.go",
	"crates/core/src/lib.rs",
	"app/src/main/java/com/example/MainActivity.java",
	"app/src/main/kotlin/Main.kt",
	"include/vector.hpp",
	"lib/parser.c",
	"scripts/deploy.sh",
	"config/settings.yaml",
	"config/nginx.conf",
	"db/schema.sql",
	".gitignore",
	".env",
	"notes.txt",
	"data/export.csv",
	"web/App.vue",
	"web/page.php",
	"templates/base.jinja2",
	"assets/logo.svg",
	"tests/test_app.lua",
	"unknown.weirdext",
];

/** Content URIs and URLs that Acode's file system layer handles. */
export const URLS = [
	"content://com.android.externalstorage.documents/tree/primary%3AProjects::primary:Projects/acode/src/main.js",
	"content://com.android.externalstorage.documents/tree/primary%3ADocuments/document/primary%3ADocuments%2Fnotes%2Ftodo.md",
	"file:///storage/emulated/0/Projects/web/index.html",
	"file:///data/user/0/com.foxdebug.acode/files/public/plugin/main.js",
	"ftp://user:pass@example.com:21/var/www/html/index.php",
	"sftp://user@192.168.1.10:22/home/user/project/src/lib.rs?keyFile=/sdcard/id_rsa",
	"https://example.com/path/to/file.js?query=1#hash",
	"/sdcard/Download/archive/../readme.txt",
];
