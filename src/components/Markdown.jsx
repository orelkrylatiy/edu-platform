import { createContext, useContext } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingSlug, linkWiki } from "../app/markdown.js";
import { readRoute } from "../app/runtime.js";

export { headingSlug, linkWiki } from "../app/markdown.js";

export const CourseContext = createContext(null);

export function RenderMarkdown({ text }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => (
          <a
            href={href}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}
            onClick={(event) => {
              if (href?.startsWith("#/")) {
                const route = readRoute(href);
                const targetPage = route.page || route.course;
                if (targetPage === "focus") {
                  event.preventDefault();
                  window.dispatchEvent(new CustomEvent("workspace:open-timer"));
                  return;
                }
              }
              if (href?.startsWith("#workspace-doc/")) {
                event.preventDefault();
                const [, id, anchor = ""] = href.slice(1).split("/");
                window.dispatchEvent(
                  new CustomEvent("workspace:open-document", {
                    detail: { id, anchor: decodeURIComponent(anchor) },
                  }),
                );
              }
            }}
          >
            {children}
          </a>
        ),
        h2: ({ children }) => (
          <h2 id={"doc-heading-" + headingSlug(children)}>{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 id={"doc-heading-" + headingSlug(children)}>{children}</h3>
        ),
        img: ({ alt }) => (
          <span className="image-placeholder">[{alt || "image"}]</span>
        ),
      }}
    >
      {text}
    </Markdown>
  );
}
export function Md({ children }) {
  const course = useContext(CourseContext);
  const content = linkWiki(children, course);
  return (
    <>
      {content
        .split(/(<details>[\s\S]*?<\/details>)/g)
        .map((segment, index) => {
          const hint = segment.match(
            /^<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>$/,
          );
          return hint ? (
            <details className="study-hint" key={index}>
              <summary>{hint[1].trim()}</summary>
              <div className="prose">
                <RenderMarkdown text={hint[2].trim()} />
              </div>
            </details>
          ) : (
            <RenderMarkdown key={index} text={segment} />
          );
        })}
    </>
  );
}
