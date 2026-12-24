// Lets the whole site switch between the red theme and the blue and green one.
// Every color listed in lib/themeTokens.json is written in the source as its
// first value there; this turns it into `rgb(var(--c-name) / alpha)` in the built CSS
// (Tailwind classes included), and fills `@theme-tokens` in globals.css with
// the sets: [as written = /arhan, blue theme, red theme if brighter].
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

// Red is darker to the eye than cyan, so its see-through borders and glows are
// multiplied by --glow (1 in the blue theme and on /arhan).
const glow = (a) => (/^[\d.]+$/.test(a) && Number(a) > 0 && Number(a) < 1 ? `calc(${a} * var(--glow))` : a);

function themed(value) {
  return value
    .replace(HEX, (m) => { const n = byTriple.get(triple(m).join(",")); return n ? `rgb(var(--c-${n}))` : m; })
    .replace(RGB, (m, r, g, b, a) => { const n = byTriple.get(`${r},${g},${b}`); return n ? `rgb(var(--c-${n})${a ? ` / ${glow(a)}` : ""})` : m; });
}

const block = (i) => Object.entries(tokens).map(([n, pair]) => `--c-${n}: ${triple(pair[i] ?? pair[0]).join(" ")};`).join(" ");

const plugin = () => ({
  postcssPlugin: "jarvis-theme",
  OnceExit(root, { postcss, result }) {
    // Rebuild the CSS when the table changes (otherwise caches keep old colors).
    result.messages.push({ type: "dependency", plugin: "jarvis-theme", file: FILE, parent: result.opts.from });
    load();
    root.walkDecls((d) => { const v = themed(d.value); if (v !== d.value) d.value = v; });
    root.walkAtRules("theme-tokens", (at) => {
      at.replaceWith(postcss.parse(
        `:root { --glow: 1.8; ${block(2)} } :root:has(.arhan) { --glow: 1; ${block(0)} } :root[data-theme="blue"]:not(:has(.arhan)) { --glow: 1; ${block(1)} }`).nodes);
    });
  },
});
plugin.postcss = true;
module.exports = plugin;
module.exports.themed = themed;
