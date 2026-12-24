// Lets the whole site switch between the red theme and the blue and green one.
// Every color listed in lib/themeTokens.json is written in the source as its
// red value; this turns it into `rgb(var(--c-name) / alpha)` in the built CSS
// (Tailwind classes included), and fills `@theme-tokens` in globals.css with
// both sets. /arhan always keeps the red set.
const fs = require("fs");
const path = require("path");
const FILE = path.join(__dirname, "lib/themeTokens.json");

const triple = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
let tokens, byTriple;
function load() {
  tokens = JSON.parse(fs.readFileSync(FILE, "utf8"));
  byTriple = new Map(Object.entries(tokens).map(([name, [red]]) => [triple(red).join(","), name]));
}
load();
const HEX = /#[0-9a-f]{6}\b/gi;
const RGB = /rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+%?|var\([^()]*\)))?\s*\)/gi;

function themed(value) {
  return value
    .replace(HEX, (m) => { const n = byTriple.get(triple(m).join(",")); return n ? `rgb(var(--c-${n}))` : m; })
    .replace(RGB, (m, r, g, b, a) => { const n = byTriple.get(`${r},${g},${b}`); return n ? `rgb(var(--c-${n})${a ? ` / ${a}` : ""})` : m; });
}

const block = (i) => Object.entries(tokens).map(([n, pair]) => `--c-${n}: ${triple(pair[i]).join(" ")};`).join(" ");

const plugin = () => ({
  postcssPlugin: "jarvis-theme",
  OnceExit(root, { postcss, result }) {
    // Rebuild the CSS when the table changes (otherwise caches keep old colors).
    result.messages.push({ type: "dependency", plugin: "jarvis-theme", file: FILE, parent: result.opts.from });
    load();
    root.walkDecls((d) => { const v = themed(d.value); if (v !== d.value) d.value = v; });
    root.walkAtRules("theme-tokens", (at) => {
      at.replaceWith(postcss.parse(`:root { ${block(0)} } :root[data-theme="blue"]:not(:has(.arhan)) { ${block(1)} }`).nodes);
    });
  },
});
plugin.postcss = true;
module.exports = plugin;
module.exports.themed = themed;
