import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FiArrowLeft } from "react-icons/fi";
import { formatPostDate } from "../data/posts";

const SITE_TITLE = "Buğra Yanılmaz";

// Markdown files are fetched once per visit and kept here
const contentCache = new Map();

// Open external links in a new tab
function MarkdownLink({ node, href = "", children, ...props }) {
  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

const markdownComponents = { a: MarkdownLink };

function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function WritingPost({ post }) {
  const [content, setContent] = useState(
    () => contentCache.get(post.file) ?? null
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (contentCache.has(post.file)) return undefined;

    let cancelled = false;
    fetch(post.file)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        contentCache.set(post.file, text);
        if (!cancelled) setContent(text);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [post.file]);

  useEffect(() => {
    document.title = `${post.title} – ${SITE_TITLE}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [post.title]);

  return (
    <article className="writing-post">
      <Link to="/writing" className="project-back-link writing-back-link">
        <FiArrowLeft /> All writing
      </Link>

      <header className="writing-post-header">
        <h1 className="writing-post-title">{post.title}</h1>
        <p className="writing-post-meta">
          {formatPostDate(post.date)}
          {content && ` · ${readingTime(content)} min read`}
        </p>
      </header>

      {post.cover && (
        <div className="writing-post-cover">
          <img src={post.cover} alt="" />
        </div>
      )}

      {failed && (
        <p className="writing-post-error">
          This post couldn't be loaded. Please try again later.
        </p>
      )}

      {content && (
        <div className="prose">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        </div>
      )}
    </article>
  );
}

export default WritingPost;
