import React from "react";
import { Link, useParams } from "react-router-dom";
import { FiEdit3 } from "react-icons/fi";
import { formatPostDate, getPostBySlug, getPosts } from "../data/posts";
import WritingPost from "./WritingPost";
import NotFound from "./NotFound";

// Two-pane layout: the post list sits next to the sidebar and the selected
// post opens on the right. On mobile only one pane is shown at a time.
function Writing() {
  const { slug } = useParams();
  const posts = getPosts();
  const activePost = slug ? getPostBySlug(slug) : null;

  return (
    <div className={`writing-layout ${slug ? "has-post" : ""}`}>
      <aside className="writing-list">
        <header className="writing-list-header">
          <h1>Writing</h1>
        </header>

        {posts.length === 0 ? (
          <p className="writing-list-empty">No posts yet.</p>
        ) : (
          <nav className="writing-list-items" aria-label="Posts">
            {posts.map((post) => {
              const isActive = post.slug === slug;
              return (
                <Link
                  key={post.slug}
                  to={`/writing/${post.slug}`}
                  className={`writing-list-item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="writing-list-item-title">{post.title}</span>
                  <span className="writing-list-item-meta">
                    {formatPostDate(post.date)}
                    {post.draft && <span className="draft-badge">Draft</span>}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}
      </aside>

      <section className="writing-content">
        {!slug && (
          <div className="writing-placeholder">
            <FiEdit3 />
            <p>
              {posts.length > 0
                ? "Select a post to start reading."
                : "Posts are coming soon."}
            </p>
          </div>
        )}
        {slug && activePost && (
          <WritingPost key={activePost.slug} post={activePost} />
        )}
        {slug && !activePost && <NotFound />}
      </section>
    </div>
  );
}

export default Writing;
