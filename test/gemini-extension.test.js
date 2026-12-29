import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { GEMINI_CALLBACK_PORT, findClient } from "../src/install.js";

/**
 * The Gemini CLI extension lives at the package root, because the gallery
 * and `gemini extensions install` read the root of the public repo. Its
 * skill and commands are copies or ports of the Claude Code plugin's, so
 * these keep the two from drifting apart.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const json = (p) => JSON.parse(read(p));

describe("the Gemini CLI extension", () => {
  const ext = json("gemini-extension.json");

  test("has the package's version", () => {
    assert.equal(ext.version, json("package.json").version);
  });

  test("points at the hosted server and its context file exists", () => {
    assert.equal(ext.mcpServers.skyelight.httpUrl, "https://app.skyelight.ai/mcp");
    assert.ok(read(ext.contextFileName).startsWith("# Skyelight"));
  });

  test("signs in as the same pre-registered client as Cursor", () => {
    const cursor = json("plugin-cursor-chatgpt/.cursor-plugin/plugin.json");
    const { oauth } = ext.mcpServers.skyelight;
    assert.equal(oauth.clientId, cursor.mcpServers.skyelight.auth.CLIENT_ID);
    assert.equal(
      oauth.redirectUri,
      `http://localhost:${GEMINI_CALLBACK_PORT}/oauth/callback`,
    );
    // The same settings `init --client gemini` writes.
    const written = findClient("gemini").entry(ext.mcpServers.skyelight.httpUrl, oauth.clientId);
    assert.deepEqual(written, ext.mcpServers.skyelight);
  });

  test("its skill is the plugin's skill, word for word", () => {
    assert.equal(
      read("skills/skyelight-feedback/SKILL.md"),
      read("plugin/skills/skyelight-feedback/SKILL.md"),
    );
  });

  test("ports every plugin skill that is run by name", () => {
    const plugin = readdirSync(join(root, "plugin/skills"))
      .filter((name) => name !== "skyelight-feedback")
      .sort();
    const gemini = readdirSync(join(root, "commands/skyelight"))
      .map((f) => f.replace(/\.toml$/, ""))
      .sort();
    assert.deepEqual(gemini, plugin);
    for (const name of gemini) {
      const toml = read(`commands/skyelight/${name}.toml`);
      assert.match(toml, /^description = "/m);
      assert.ok(toml.includes("{{args}}"), `${name} passes its arguments`);
      assert.ok(!toml.includes("$ARGUMENTS"), `${name} uses Claude's syntax`);
    }
  });

  // Cursor and ChatGPT read the same skills from a folder of their own.
  test("the Cursor and ChatGPT plugin has the same skills and server, word for word", () => {
    for (const file of [
      ...readdirSync(join(root, "plugin/skills")).map((name) => `skills/${name}/SKILL.md`),
      ".mcp.json",
    ]) {
      assert.equal(read(`plugin-cursor-chatgpt/${file}`), read(`plugin/${file}`), file);
    }
  });

  // Once a plugin is live, the directory refuses any update to its text while
  // any file holds one of these ("Text changed in a plugin with commands").
  // It matches words, so harmless text counts. It refused plugin 1.0.11 for
  // a code block in the README.
  test("the plugin's text has no commands, code blocks or addresses", () => {
    const banned = [
      [/```|~~~|^(?: {4}|\t)/m, "a code block"],
      [/https?:|www\.|[\w-]+@[\w-]+/i, "a web or email address"],
      [/\b[\w-]*\.[a-z]{2,}\b/i, "a dotted name, read as an address"],
      [/\]\(|<\w+[^>]*>|&#?\w+;/, "a link, tag or character code"],
      [/\$\w|\$\{/, "a variable"],
      [/(^|\s)--\w/, "an option"],
      [/\b(install\w*|download\w*|npm|npx|pnpm|yarn|pip3?|brew|curl|wget)\b/i, "an install word"],
      [/\b(image|icon|logo|font|screenshot)s?\b/i, "a word that may point at the icon"],
      [/\b(token|secret|password|api key|credential)s?\b/i, "a credential word"],
    ];
    const files = readdirSync(join(root, "plugin"), { recursive: true }).filter((f) => f.endsWith(".md"));
    assert.equal(files.length, 4);
    for (const file of files) {
      const text = read(`plugin/${file}`);
      for (const [pattern, what] of banned) {
        assert.ok(!pattern.test(text), `${file} has ${what}: ${text.match(pattern)?.[0]}`);
      }
    }
  });

  // An update must keep every image as it is in the live version, path and
  // bytes, or the directory refuses it. It refused plugin 1.0.10 on that.
  test("the plugin's only image is the icon that is live, unchanged", () => {
    const images = readdirSync(join(root, "plugin"), { recursive: true }).filter((f) =>
      /\.(png|jpe?g|gif|webp|ico|svg)$/i.test(f),
    );
    assert.deepEqual(images, ["icon.png"]);
    assert.equal(json("plugin/.claude-plugin/plugin.json").icon, "./icon.png");
    const bytes = readFileSync(join(root, "plugin/icon.png"));
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      "b5884668dc67b7a965452405dac514604e223d61964f1a784eb73cf6916e51fa",
    );
  });

  // Anthropic's directory refuses files outside this list, and files Claude
  // Code loads as a command, an agent or settings, unless the publisher is
  // Verified. That includes another tool's settings, such as a
  // `.cursor-plugin` folder. It refused plugins 1.0.8 and 1.0.9 on that rule.
  test("the plugin folder holds only what Claude's directory accepts", () => {
    const files = readdirSync(join(root, "plugin"), { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) => join(f.parentPath ?? f.path, f.name).slice(join(root, "plugin").length + 1));
    assert.ok(files.length > 0);
    for (const file of files) {
      if (file === "LICENSE") continue;
      assert.match(file, /\.(md|txt|json|ya?ml|png|jpe?g|gif|webp|ico)$/, file);
      assert.match(file, /^(\.claude-plugin\/|\.mcp\.json$|[^.])/, file);
      assert.doesNotMatch(file, /(^|\/)(commands|agents|hooks|bin)\/|(^|\/)settings[^/]*\.json$/, file);
    }
  });
});
