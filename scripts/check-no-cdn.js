/**
 * Fails when the built plugin loads code from a third-party CDN
 * (WordPress.org guideline 8). Run after both builds (plugin and controls).
 *
 * The Monaco loader bundled in dist/modules.js still carries its default CDN
 * address as a fallback. That fallback is only used when the controls are not
 * told where this plugin lives, so it is allowed here, but only together with
 * the override that points Monaco at assets/vendors/monaco/vs.
 */
const fs = require("fs");
const path = require("path");

const dist = path.resolve(__dirname, "../dist");
const cdn = /(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|cdnjs\.com|ajax\.googleapis\.com)/;
const monacoDefault = /https:\/\/cdn\.jsdelivr\.net\/npm\/monaco-editor@[\d.]+\/min\/vs/g;
const localOverride = "assets/vendors/monaco/vs";

const problems = [];

// Every .js/.css under dist/, subfolders included (dist/frontend/ and others).
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [path.relative(dist, full)];
  });

for (const file of walk(dist).filter((f) => /\.(js|css)$/.test(f))) {
  const code = fs.readFileSync(path.join(dist, file), "utf8");
  const hasDefault = monacoDefault.test(code);
  monacoDefault.lastIndex = 0;
  const rest = code.replace(monacoDefault, "");

  if (cdn.test(rest)) {
    problems.push(`dist/${file} references a third-party CDN.`);
  }
  if (hasDefault && !code.includes(localOverride)) {
    problems.push(
      `dist/${file} loads Monaco from jsDelivr and has no override to ${localOverride}.`
    );
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("No third-party CDN code in dist.");
