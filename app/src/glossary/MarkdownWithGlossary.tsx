import React from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { GlossaryRichChildren } from "./GlossaryRichChildren";

type MarkdownWithGlossaryProps = {
  text: string;
};

function splitLiChildren(children: React.ReactNode) {
  const flat = React.Children.toArray(children);
  const textish: React.ReactNode[] = [];
  const sublists: React.ReactNode[] = [];

  for (const node of flat) {
    if (React.isValidElement(node) && typeof node.type === "string") {
      if (node.type === "ul" || node.type === "ol") {
        sublists.push(node);
        continue;
      }
    }
    textish.push(node);
  }

  return { textish, sublists };
}

// Defined once outside the component. If these were created inline,
// React would get new component functions on every render and rebuild
// every paragraph and list item each time.
const REMARK_PLUGINS = [remarkGfm];
const REHYPE_PLUGINS = [rehypeSanitize];

const MARKDOWN_COMPONENTS: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  p: ({ children }) => (
    <p>
      <GlossaryRichChildren>{children}</GlossaryRichChildren>
    </p>
  ),
  li: ({ children }) => {
    const { textish, sublists } = splitLiChildren(children);
    return (
      <li>
        {textish.length > 0 && (
          <GlossaryRichChildren>{textish}</GlossaryRichChildren>
        )}
        {sublists}
      </li>
    );
  },
};

export const MarkdownWithGlossary: React.FC<MarkdownWithGlossaryProps> = ({
  text,
}) => {
  return (
    <div
      lang="de"
      className="
        prose prose-sm max-w-none whitespace-normal text-emerald-950
        break-words hyphens-auto prose-a:[overflow-wrap:anywhere]
        prose-ul:pl-4 prose-ol:pl-4 md:prose-ul:pl-6 md:prose-ol:pl-6
        prose-li:my-1 [&_li>p]:my-0
      "
    >
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        rehypePlugins={REHYPE_PLUGINS}
        components={MARKDOWN_COMPONENTS}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
};
