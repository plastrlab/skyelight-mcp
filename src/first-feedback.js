/**
 * What an agent is told when there is no feedback yet.
 *
 * One next step first, taken in the chat: put the page the person is making
 * at a link they can comment on. The links that send them somewhere else
 * (a sample page, an extension, a script tag) come after it.
 *
 * Two things it must not get wrong. The link opens for anyone who has it,
 * so the agent waits for a yes. And opening it is not commenting on it: that
 * takes an invite, or guests turned on (paid plans), so it does not promise
 * that a client can.
 */

/** The offer, for a project (or an account) with nothing published. */
export const PUBLISH_OFFER =
  "If you and the person have made a page or component in this chat, offer " +
  "this first: \"Want me to put the page we're working on at a link where " +
  "you can click any part of it and leave a comment? I'll read your comments " +
  'back here and make the changes." On a yes, call publish_review_link ' +
  "with its complete code and a name. Wait for the yes: anyone with the link " +
  "can open the page.";

/** What to do once a page is up: comment, come back, bring someone in. */
export const COMMENT_AND_RETURN =
  "Ask the person to open it, click any part of the page, write what should " +
  "change, then tell you when they are done: read the comments with " +
  "list_items. They need to be signed in to Skyelight in that browser.";

export const INVITE_OTHERS =
  "To let someone else comment, use Share on the project page: inviting a " +
  "reviewer is free.";

/**
 * How a project's first feedback gets in, for an empty project. A server
 * older than `canPublish` and `reviewLink` sends neither, and gets the list
 * of links alone.
 */
export function firstFeedbackLines(ff) {
  const lines = [];
  if (ff.reviewLink) {
    lines.push(
      `"${ff.reviewLink.name}" is up at ${ff.reviewLink.shareUrl}, waiting for its first comment. ${COMMENT_AND_RETURN}`,
      INVITE_OTHERS,
      "",
      "Other ways to leave feedback:",
    );
  } else if (ff.canPublish) {
    lines.push(
      `${PUBLISH_OFFER} Use projectId ${ff.projectId}.`,
      "",
      "If there is no page in this chat, offer one of these:",
    );
  } else {
    lines.push("Offer the person a way to leave their first feedback:");
  }
  if (ff.canAddBadge) {
    lines.push(
      "- On an app of theirs that is already online: call " +
        "publish_review_link with the app's URL. It returns a script tag " +
        "to add; if you can edit the app's code, offer to add it.",
    );
  }
  lines.push(
    `- On a sample page, to see how it works, nothing to install: ${ff.sampleUrl}`,
    `- On any site, with the Chrome extension: ${ff.extensionUrl}`,
    `New feedback shows up in list_items. Project page: ${ff.projectUrl}`,
  );
  return lines;
}
