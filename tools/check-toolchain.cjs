const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs"), path = require("node:path");
const root = path.resolve(__dirname, "..");
const expected = fs.readFileSync(path.join(root, ".nvmrc"), "utf8").trim();
assert.equal(process.versions.node, expected, "Unexpected Node.js version");
const npm = process.platform === "win32" ? execFileSync("cmd.exe", ["/d", "/c", "npm --version"], {encoding:"utf8"}).trim() : execFileSync("npm", ["--version"], {encoding:"utf8"}).trim();
assert.equal(npm, require("../package.json").packageManager.split("@").at(-1), "Unexpected npm version");
console.log("Node.js", process.versions.node, "| npm", npm, "| V8", process.versions.v8, "| OpenSSL", process.versions.openssl);
