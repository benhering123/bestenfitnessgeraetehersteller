// Internal-link guard for MDX copy and generated blocks.
//
// Copy links to posts that may not be published yet. An internal link whose
// target is not a published page of this build renders as plain text (same
// words, no <a>), so the site never ships a broken internal link. Drafts count
// as unpublished unless SHOW_DRAFTS=1. Once the target goes live, the next build
// turns the text back into a link without any edit to the copy. External links,
// anchors and mailto links pass through untouched.

import type { ComponentPropsWithoutRef } from "react";
import { isPublishedRoute } from "@/lib/routes";

function isInternal(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

export function SmartLink(props: ComponentPropsWithoutRef<"a">) {
  const { href, children, ...rest } = props;
  if (typeof href === "string" && isInternal(href) && !isPublishedRoute(href)) {
    return <span className="link-pending">{children}</span>;
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
