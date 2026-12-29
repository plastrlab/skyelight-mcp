# Changelog

Notable changes to `@skyelight/mcp`. Dates are npm publish dates.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this package follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

What a version number means here: the tools are the interface. A **minor** is a
new tool, a new argument, or a new field in a result — an agent that ignores it
keeps working. A **patch** is a fix or a wording change. A **major** would be
removing a tool or an argument, or changing what an existing field means, and
there has not been one.

## Plugin 1.0.12 — 2026-12-29

The npm package is unchanged. The Claude plugin's README and skills have no
code blocks, web addresses or variables, which Claude's directory refuses in an
update. The skills do the same work.

## Plugin 1.0.11 — 2026-12-29

The npm package is unchanged. The Claude plugin's icon is back where it was,
byte for byte: Claude's directory doesn't accept an update that changes it.

## Plugin 1.0.10 — 2026-12-29

The npm package is unchanged. The Cursor and ChatGPT plugin files moved out of
`plugin/` into `plugin-cursor-chatgpt/`, so the Claude plugin folder holds only
what Claude reads. The skills are the same in both.

## Plugin 1.0.9 — 2026-12-29

The npm package is unchanged. In the Claude Code and Cursor plugin,
`fix-feedback` and `whats-new` are now skills instead of command files, and the
license is `LICENSE.md`. Claude's plugin directory doesn't accept command files
or files with no extension from this publisher. You run both by the same names.

## 1.4.0 — 2026-12-29

### Changed

- **What the person asks for in chat comes before a hand-off.** On a thread
  set to Investigate or Plan, the agent still replies with `post_update` and
  changes no code by default. If the person asks it to make the change anyway,
  it says how the thread is set, suggests posting a plan first, then does what
  they choose. Before, it refused until the hand-off was switched to Fix. The
  Claude Code, Cursor and Codex plugins are 1.0.8 with the same wording.
- **An empty account offers the page in the chat first.** With no feedback
  yet, `list_projects`, `list_items`, `create_project` and `whats_new` tell
  the agent to offer to publish the page it is making with the person
  (`publish_review_link` with its code), after a yes. Once one is up, they
  point to its link. The sample page, the extension and the script tag come
  after. `firstFeedback` gains `projectId`, `canPublish` and `reviewLink`.
- **`publish_review_link` says what to do next:** open it, comment, come back
  to the chat. It also names an empty placeholder project after the page.
- **Free counts tool calls, not agent threads.** This is a change on the
  server, so it applies to every version of the package: on Free, every tool
  call counts one, 25 a month per organization. The README says so, and the
  allowance line `list_workspaces` shows reads "agent tool calls".

## 1.3.0 — 2026-11-30

### Changed

- **`list_projects` names a placeholder project.** An account that connects
  from an agent now starts with a space and a project called "My first
  project". `list_projects` marks it (`placeholder: true`), and
  `create_project` renames it while it holds no feedback, so the first
  project is the one the person asked for.
  The server instructions mention it.

## 1.2.0 — 2026-11-18

### Added

- **`create_project`.** Makes a project from a name, so somebody who signed
  up from their agent can finish setting up in the chat. Its answer says how
  the first feedback gets in: a sample page to pin on now, the Chrome
  extension, or `publish_review_link` for their own app. The same name twice
  returns the same project.

### Changed

- **Empty accounts say what to do next.** `list_workspaces`, `list_projects`
  and `list_items` point to `create_project` when there is no project, and
  `list_items` on a project with no feedback lists the ways to leave the
  first. The server instructions mention it too.

## 1.1.2 — 2026-11-06

### Changed

- **MIT licensed.** This package and the plugins in this repository (Claude
  Code, Cursor, Codex, Gemini CLI) are now under the MIT License. Versions
  0.5.3 to 1.1.1 stay under the license they shipped with. The Skyelight
  service, and the hosted server at `https://app.skyelight.ai/mcp`, are
  unchanged and still need a Skyelight account.

## 1.1.1 — 2026-11-05

### Changed

- **Gemini reports feedback in plain words.** `GEMINI.md` tells Gemini to
  say what each person asked for and who asked, grouped by page, and to keep
  item IDs, selectors and component names for its own tool calls unless you
  are about to fix the item or ask for them.
- **Gemini CLI sign-in is a step you take.** Gemini CLI lists Skyelight's
  tools before anyone signs in, so it never starts the sign-in itself; the
  first tool call just fails. `GEMINI.md` and the README now say to run
  `/mcp auth skyelight` once after installing.

## 1.1.0 — 2026-11-05

### Added

- **Gemini CLI.** The repository is now also a Gemini CLI extension:
  `gemini extensions install https://github.com/plastrlab/skyelight-mcp`.
  `gemini-extension.json` points Gemini at the hosted server and signs in as
  Skyelight's pre-registered client; `GEMINI.md`, the `skyelight-feedback`
  skill and the two commands (`/skyelight:whats-new`,
  `/skyelight:fix-feedback`) come with it.
- `init --client gemini` adds Skyelight to `~/.gemini/settings.json`.

### Changed

- **The MCP Registry name is `ai.skyelight/mcp`**, proved by the skyelight.ai
  domain. It was `io.github.plastrlab/skyelight-mcp`, which is removed: the
  registry lets only one name hold the hosted server's URL. The npm package
  is still `@skyelight/mcp`; nothing to change for anyone who has it
  installed.
- The `skyelight-feedback` skill lists open items with `list_items` and keeps
  `whats_new` for when you ask what changed, since it moves your bookmark.
  Plugin 1.0.6.
- `whats_new` says when to use it (the user asks what changed since they last
  checked) instead of telling the agent to call it at the start of a session.
  Unasked calls moved the bookmark. From Anthropic's connector directory review.

## 1.0.0 — 2026-10-23

1.0.0 says the tools are a stable interface. Nothing was removed or changed
in meaning, so an agent written for 0.9 keeps working.

### Added

- **Listed in the official MCP Registry.** `server.json` names both ways to
  connect: the hosted server at `https://app.skyelight.ai/mcp` and this
  package over stdio. A workflow publishes it to the registry when a release
  is tagged.
- `SECURITY.md`: how to report a security problem.

### Changed

- `whats_new` is marked as a write, not read-only, since it moves your "last
  looked" bookmark. Clients that ask before a write now ask before it.
- The description, keywords and homepage
  (`https://skyelight.ai/docs/mcp`) on npm.
- The README says which tools read and which change things, and gives
  Free's agent thread rule as it is now: each conversation counts once, and
  each thread the agent works counts once a month.

## 0.9.3 — 2026-10-20

### Fixed

- **Cursor signs in.** `init --client cursor` now writes Skyelight's
  sign-in client into Cursor's `auth` block. Cursor can only register itself
  with dynamic client registration, which Skyelight doesn't offer, so
  without the client every tool call failed with "does not support dynamic
  client registration".

### Added

- **The plugin installs in Cursor.** The same `plugin/` folder now carries a
  Cursor manifest (`.cursor-plugin/plugin.json`, with the server and its
  sign-in client) and a marketplace file at the repository root, for the
  Cursor Marketplace. Plugin 1.0.3; the Claude Code side changes only in its
  README.

## 0.9.2 — 2026-10-19

### Changed

- **Hand-offs are binding.** When a thread is handed to the agent to
  investigate or plan, the tools tell it to reply on the thread with
  `post_update` and change no code, even if asked in chat to start. Switching
  the hand-off to Fix is the go-ahead.
- **Free includes the agent tools.** A paid seat on any plan can use them. Free
  covers 25 threads a month, and Pro and above have no limit. The README and
  the plugin README now say so.
- **Claude Code plugin 1.0.2.** The skill gives hand-offs their own section,
  and its old "Reviews and hand-offs" heading is now "Project summaries".

## 0.9.1 — 2026-10-14

### Changed

- **The Claude Code plugin is ready for Anthropic's directory.** An icon,
  docs, support, privacy and terms links in `plugin.json`, its own README
  (what it does and what data it sends) and LICENSE. Nothing changed in the
  npm package.

## 0.9.0 — 2026-10-14

### Added

- **A Claude Code plugin.** `/plugin marketplace add plastrlab/skyelight-mcp`,
  then `/plugin install skyelight@skyelight`. It connects to the hosted server
  (OAuth, no token) and adds a skill for working through feedback and two
  commands, `/skyelight:whats-new` and `/skyelight:fix-feedback`. The files are
  `.claude-plugin/marketplace.json` and `plugin/`; npm doesn't ship them.

- **Every tool has a title.** A name for people ("List feedback", "Merge
  duplicates"), sent as `title` and as `annotations.title`, which clients show
  in their tool lists and approval prompts and connector directories require.
  The hosted server at `app.skyelight.ai/mcp` serves them already.

## 0.8.2 — 2026-10-10

### Changed

- **`get_item` says what the browser saw.** When a pin captured them, the
  item's text now has a "Seen in …" line (browser, OS, window, color scheme,
  language) and an "On the page just before the pin:" list: uncaught errors
  with where they came from, `console.error` and `console.warn` messages, and
  requests that failed with a 4xx or 5xx, each with how long before the pin.
  An error the browser hid ("Script error." from a script on another site)
  says so, names the page's scripts from other sites it could have come from,
  and how to see the real error. Pins without this capture read as before.
  The hosted server at `app.skyelight.ai/mcp` already prints it.

## 0.8.1 — 2026-10-09

### Fixed

- **Starts without credentials.** With no token configured, the server used
  to print the setup message and exit before the handshake, so MCP
  directories and clients checking what it can do saw no tools at all. It
  now completes the handshake and lists its tools; each tool call returns the
  setup message as its error until a token is configured. Nothing more is
  exposed than the README and source already show. The hosted server at
  `app.skyelight.ai/mcp` already worked this way.

## 0.8.0 — 2026-10-08

### Added

- **`list_items` filters by hand-off.** A new `task` argument (`investigate`,
  `plan`, `fix`, or `none`) returns only the items a person handed to an agent
  with that task in the app, or only those with none. Each row in the list now
  names its hand-off, so an agent can choose its work without fetching every
  item.

## 0.7.3 — 2026-10-08

### Changed

- **Docs.** The README opens with a picture of Skyelight. No change to the
  tools.

## 0.7.2 — 2026-10-08

### Changed

- **Source on GitHub.** The package's source is published at
  [github.com/plastrlab/skyelight-mcp](https://github.com/plastrlab/skyelight-mcp),
  and `package.json` names it as the repository, so npm links to it. The
  license is unchanged: free to install and run with a Skyelight account
  (see `LICENSE`). No change to the tools.

## 0.7.1 — 2026-10-05

### Changed

- **Docs.** The README lists `publish_review_link` and says what the MCP
  does on Free. No change to the tools.

## 0.7.0 — 2026-10-05

### Changed

- **`publish_prototype` is now `publish_review_link`, and takes `code` or
  `url`.** With `code`, as before: Skyelight hosts one file at its own link.
  With `url`, a deployed app (Lovable, v0, Bolt, Vercel) goes on the
  project's Review Links, and the answer carries the script tag to add to
  the app's `<head>`. Code that is part of a larger app is no longer hosted;
  the answer says to send the app's `url`. The server still answers the old
  name, so 0.6.0 keeps working.
- **`source`:** where a hosted prototype was made (`claude`, `openai`, `v0`,
  `lovable` and others), shown as its logo on the project's Review Links.

- **`list_workspaces` says what an agent can't do in a workspace:** a
  reviewer seat, a plan without agent tools, or Free, whose MCP publishes
  prototypes.

## 0.6.0 — 2026-10-05

### Added

- **`publish_prototype`.** Hosts a prototype on Skyelight: pass the complete
  code of one file (an HTML page, or one React component with an export
  default) and Skyelight serves it at its own link with the review badge on
  it, in a project of your choosing or a new one. Returns the share link and
  the project link. Publishing again with the same `prototypeId`, or the same
  name in the same project, makes a new version at the same link. Owners,
  admins and collaborators; on a person's own connection.

## 0.5.3 — 2026-10-02

### Changed

- **License.** `@skyelight/mcp` is now proprietary ("UNLICENSED" on npm; see
  `LICENSE`): it may be used to connect your own tools to your own Skyelight
  account, and not copied, modified or redistributed. Versions up to 0.5.2
  stay under the MIT License they were published with. No change to the
  tools or how they behave.

## 0.5.2 — 2026-09-30

### Changed

- **Docs.** The README links the full guide,
  [skyelight.ai/docs/mcp](https://skyelight.ai/docs/mcp), and the REST API
  reference, [skyelight.ai/docs/api](https://skyelight.ai/docs/api).

## 0.5.1 — 2026-09-29

### Changed

- **Skyelight's own address.** `npx @skyelight/mcp init` registers
  `https://app.skyelight.ai/mcp` by default, instead of the deployment's
  `.convex.site` host, and the README gives `https://app.skyelight.ai` as
  `SKYELIGHT_API_URL`. Servers registered with the old address keep
  working; re-run `init` to move to the new one.

## 0.5.0 — 2026-09-29

### Added

- **Seven tools for working with a project's history.** `whats_new` catches
  you up since you last looked, from a bookmark kept per person per project.
  `project_review` returns what a project settled, for a review or hand-off
  document. `decision_log` quotes the threads where decisions were made and
  returns the project's rules; `save_rule` keeps a new one (owners and
  admins). `find_by_source` finds feedback by the file or component the build
  plugin stamped. `find_similar` checks for an existing report, and
  `merge_items` folds duplicates together. Needs a deployment with the
  `/api/v1/review`, `/whats-new`, `/source`, `/similar`, `/decisions`,
  `/rules` and `/items/merge` routes. `project_review` and `decision_log`
  are paged (`section`, `offset`) so a result fits in an agent's context.

- **Hosted server speaks MCP 2026-07-28.** Not in this package (its stdio
  server keeps the `initialize` handshake), but worth knowing: the hosted
  `/mcp` now answers `server/discover` and modern requests in that
  revision's shape, which ChatGPT requires.

- **The Skyelight mark and title.** `serverInfo` carries `title` and
  `icons`, so clients that show a server's icon show ours. Each tool also
  carries ChatGPT's status lines for while it runs and once it is done.

- **Tool annotations.** Every tool says whether it only reads
  (`readOnlyHint`), and `merge_items` that it hides items
  (`destructiveHint`), so clients can ask before a write.

- **Assigning and mentioning people (SKY-324).** `list_members` returns the
  workspace's people. `assign` hands an item to one of them, or unassigns it
  with `null`. `create_item` takes `assignee` and `mentions`, and
  `post_update` takes `mentions`. People can be named by name, email, id or
  `me`; an ambiguous name is refused with the candidates. They are notified
  the way an assignment or a mention in the app notifies them. Needs a
  deployment with the `/api/v1/members` and `/api/v1/items/assign` routes.

- **A picker when several agents are installed.** `init` detected them all
  along and then refused to choose: it printed the list and exited 1, as
  though having two editors were an error. Most developers have more than
  one, so the commonest case on the first command anybody runs was a dead
  end. It asks now, with `a` for every agent at once.
- **`--client all`**, the same thing without the question.
- **`npx @skyelight/mcp remove`**, which there was no command for at all —
  uninstalling meant knowing where five different agents keep their config
  and editing each by hand. Defaults to every agent rather than asking
  which one to forget, takes Codex's `oauth` sub-table with the server
  (removing only the first leaves a table that parses as a server with no
  url), and leaves `mcpServers` in place when it empties: it is the
  client's key, not ours.
- **Skyelight's own colours**, from `--accent` in the app's own tokens so the
  terminal and the product are one blue rather than two that were each
  chosen to look right alone. Everything degrades: 24-bit where `COLORTERM`
  says so, the 256-colour cube otherwise, plain text under `NO_COLOR`, when
  stdout is piped, or under `TERM=dumb`. Marks fall back to ASCII where the
  locale is not UTF-8, because a console that cannot draw a glyph renders
  corruption rather than plainness.
- **The deployment in the header.** Running this against the wrong one is the
  mistake with the least visible symptom — everything succeeds, against
  somebody else's data — and nothing said which one before it happened.

### Changed

- **The help screen** lists the agents, the flags and the environment
  variables in aligned columns, rather than two example commands.
- **Registering several agents** reports one summary at the end, telling
  "added" from "already set up" instead of reporting neither.

## 0.4.1 — 2026-09-19

### Fixed

- **Two wrong permission claims in the README**, which is what npm serves on
  the package page. It said a reviewer "reads and cannot write" — a reviewer
  replies and raises items like every other role. It also said resolving stays
  a person's call "for a thread you do not own", which read as a rule for
  everyone; the actual rule touches only reviewers, who may move threads they
  opened and nobody else's. Both are now taken from `convex/mcp/writes.ts`.
- Documented the 0.4.0 tool surface, which the README had not caught up with:
  the image blocks, merged duplicates, `assignee: "me"`, and the read ceiling.

### Added

- This changelog, and it ships in the package.

## 0.4.0 — 2026-09-19

Nine things the Skyelight web app had shown a person for months that the tool
results did not carry.

### Added

- **`get_item` returns the pictures as pictures.** The screenshot taken when
  the pin was left, and any images people attached to the thread, come back as
  MCP `image` content blocks instead of links no agent tool can open. Capped at
  four per call and 4MB each; anything skipped is named with its link and the
  reason. The stdio transport fetches the storage URL, and the remote endpoint
  reads its own storage directly.
- **Merged duplicates leave the list**, and the item they were merged into
  carries `reportCount`. Five reports of one problem used to read as five bugs.
- **`list_workspaces` returns `you`** — the caller's own user id and name — and
  `list_items` accepts `assignee: "me"`. "What is assigned to me" had no way to
  be asked before.
- **`get_item` carries `linear`**, naming the issue a thread was handed to and
  who it was delegated to, so an agent stops starting work a Linear-hosted
  agent is already finishing.
- **`get_item` carries `attachments` and `reactions`.** Attachments cover the
  thread and its replies, in reading order; reactions are counted by emoji
  rather than listed one row per person.
- **List rows use the classifier's one-line summary** where there is one, with
  `excerptSource` saying whether the line is a machine summary or the
  reporter's own words. Rows used to be the first 140 characters of whatever
  somebody typed.
- **The 2,000-item read ceiling states itself.** `capped` is set when it binds
  and the narration calls the counts a floor rather than a total. The scan also
  reads newest-first, so the items it keeps when it binds are the live ones.

### Fixed

- `set_status` returned a bare string where the server expected `{ text, data }`,
  so a successful move answered with an empty content block and the model had
  no way to tell it had worked.
- `initialize` reported `0.1.0`. Both transports carried their own stale copy
  of that literal while the package shipped 0.3.0. There is one `VERSION`
  constant now, and a test asserts it matches `package.json`.
- `status=deferred` was refused with a 400 by the API the stdio transport calls,
  although every tool schema has offered `deferred` since it existed.

## 0.3.0 — 2026-09-17

### Added

- Grok in the installer's client list, and a README that lists it.

## 0.2.0 — 2026-09-09

### Added

- `npx @skyelight/mcp init` — finds the coding agent, registers the remote
  server with it, and leaves sign-in to OAuth, so nothing is pasted and no key
  is stored on disk.
- The `ui://` item card, for clients that can render an MCP Apps resource. The
  text result is complete on its own, so the card is strictly additive.

## 0.1.4 — 2026-09-09

### Added

- The component that rendered the pinned element, where `@skyelight/build`
  stamped it.

## 0.1.3 — 2026-09-09

### Added

- Projects sort by real activity rather than by when the project record last
  changed, so "anything new here?" gets a true answer.

## 0.1.2 — 2026-09-08

### Added

- The source file and line behind a pin, and a repo permalink pinned to the
  commit the page was built from.

## 0.1.1 — 2026-09-08

### Fixed

- The README npm was serving.

## 0.1.0 — 2026-09-08

First release. An MCP server over stdio that reads the feedback people left on
a running app — the thread, the page, the element they pointed at — and reports
back on it (SKY-273).
