# Skyelight for Claude

Skyelight is feedback pinned directly on the pages of a running app: a comment on a button, a heading or a layout, with the element it points at and, when the app uses the Skyelight build plugin, the source file and line behind it. This plugin gives Claude that feedback, so it can fix what people asked for and tell them when it's done.

## What it adds

- **The Skyelight connection.** Skyelight's hosted server, with tools to list, search and read feedback, check feedback on a file before editing it, post updates, set status, and publish a review link.
- **A skill for working through feedback.** Catch up, read the whole thread, check the files you'll touch, post what you changed, and leave resolving to the person who asked.
- **Two skills you run by name.** One catches you up on what is new. The other picks up an item and fixes it.

## Getting started

The first time Claude connects, it opens a browser so you can sign in to Skyelight. The plugin stores no sign-in details.

You need a Skyelight account and a seat (owner, admin or collaborator), on any plan. The Free plan has a monthly limit on tool calls. Pro and above have none.

## What data it sends

The plugin runs nothing on your machine. Claude talks to Skyelight's hosted server over an encrypted connection, signed in as you, and only when a tool is called.

- **What Skyelight receives:** each tool call and its arguments. That includes the text Claude writes when it posts an update or creates an item, the file paths it asks about, and, when it publishes a review link, the prototype code it publishes. Skyelight records each call (who, which tool, when, whether it succeeded) for usage limits and support.
- **What Claude receives:** the feedback you can already see in Skyelight: threads, who wrote them, the page and element, where it is in the source, and any page captures your workspace has turned on.
- **What it doesn't send:** your source code, files or repository, except what Claude puts in a tool call's arguments.

Every call acts with your own permissions in Skyelight. A write is yours, and Skyelight shows that it came through Claude.

The privacy policy, terms, documentation and support links are on this plugin's listing.
