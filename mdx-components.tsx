import type { MDXComponents } from "mdx/types";
import { SmartLink } from "@/components/SmartLink";

// Markdown links in MDX copy go through SmartLink, which renders an internal
// link only when its target is a published page (see components/SmartLink.tsx).
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: SmartLink, ...components };
}
