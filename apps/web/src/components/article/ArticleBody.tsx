import ReactMarkdown from "react-markdown";
// Style
import "./ArticleBody.css";

type ArticleBodyProps = {
  markdown: string;
};

export function ArticleBody({ markdown }: ArticleBodyProps) {
  return (
    <div className="prose article-body">
      <ReactMarkdown
        skipHtml
        disallowedElements={["img"]}
        components={{
          h1: "h2",
          a: ({ href, children }) =>
            href?.startsWith("http") ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ) : (
              <a href={href}>{children}</a>
            ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
