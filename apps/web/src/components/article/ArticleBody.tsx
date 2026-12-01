import type { ComponentProps } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
// Style
import "./ArticleBody.css";

type ArticleBodyProps = {
  markdown: string;
};

function ArticleLink({ href, children }: ComponentProps<"a">) {
  if (href?.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return <a href={href}>{children}</a>;
}

const COMPONENTS: Components = { h1: "h2", a: ArticleLink };

export function ArticleBody({ markdown }: ArticleBodyProps) {
  return (
    <div className="prose article-body">
      <ReactMarkdown
        skipHtml
        disallowedElements={["img"]}
        components={COMPONENTS}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
