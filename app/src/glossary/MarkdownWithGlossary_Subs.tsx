import { Children, isValidElement } from "react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { GlossaryRichChildren } from "./GlossaryRichChildren";

type MarkdownWithGlossaryProps = {
  /** Markdown from the database; may be empty while loading. */
  text: string | null | undefined;
};

// Defined once at module level. Inline arrays/objects would be recreated on
// every render, and new component functions make React remount every element.
const REMARK_PLUGINS = [remarkGfm];
const REHYPE_PLUGINS = [rehypeSanitize];

function isExternalLink(href: string | undefined): boolean {
  return !!href && /^https?:\/\//i.test(href);
}

/**
 * Splits a list item's children into its own content and nested lists,
 * so glossary terms are only linked in the item's own text and nested
 * lists are not processed twice.
 */
function splitNestedLists(children: ReactNode) {
  const content: ReactNode[] = [];
  const nestedLists: ReactNode[] = [];

  for (const child of Children.toArray(children)) {
    if (isValidElement(child) && (child.type === "ul" || child.type === "ol")) {
      nestedLists.push(child);
    } else {
      content.push(child);
    }
  }

  return { content, nestedLists };
}

const COMPONENTS: Components = {
  a: ({ href, children }) =>
    isExternalLink(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (öffnet in neuem Tab)</span>
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),

  p: ({ children }) => (
    <p>
      <GlossaryRichChildren>{children}</GlossaryRichChildren>
    </p>
  ),

  li: ({ children }) => {
    const { content, nestedLists } = splitNestedLists(children);
    return (
      <li>
        {content.length > 0 && (
          <GlossaryRichChildren>{content}</GlossaryRichChildren>
        )}
        {nestedLists}
      </li>
    );
  },
};

export function MarkdownWithGlossary({ text }: MarkdownWithGlossaryProps) {
  if (!text) return null;

  return (
    <div className="prose prose-sm max-w-none text-emerald-950 prose-ul:ml-4 prose-ol:ml-4 prose-li:my-1">
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        rehypePlugins={REHYPE_PLUGINS}
        components={COMPONENTS}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
