/**
 * Copies the Monaco editor files the Custom CSS editor needs from node_modules
 * into assets/vendors/monaco/vs, so the editor loads from this plugin instead
 * of a CDN (WordPress.org guideline 8). Runs after `wp-scripts build`.
 */
const fs = require("fs");
const path = require("path");

const source = path.resolve(__dirname, "../node_modules/monaco-editor/min/vs");
const target = path.resolve(__dirname, "../assets/vendors/monaco/vs");

if (!fs.existsSync(source)) {
  console.error("monaco-editor is not installed. Run `npm ci` first.");
  process.exit(1);
}

// The Custom CSS editor only needs the editor core and the CSS language. Skip
// the other language workers and modes (the TypeScript worker alone is ~7MB) and
// the translated UI strings.
const skip = [
  /^(ts|html|json)\.worker-.*\.js$/,
  /^(ts|html|json)Mode-.*\.js$/,
  /^nls\.messages\.(cs|de|es|fr|it|ja|ko|pl|pt-br|ru|tr|zh-cn|zh-tw)\.js\.js$/,
];

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, {
  recursive: true,
  filter: (file) => !skip.some((pattern) => pattern.test(path.basename(file))),
});
console.log(`Monaco copied to ${path.relative(process.cwd(), target)}`);
