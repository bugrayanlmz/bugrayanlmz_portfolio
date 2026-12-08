// Writing posts.
//
// To add a post:
//   1. Write it in Markdown as src/posts/<slug>.md
//   2. Import the file below and add an entry to `posts`
//
// - slug:  becomes the URL (/writing/<slug>); don't change it after sharing
// - date:  "YYYY-MM-DD"; posts are listed newest first
// - cover: optional image shown above the post, e.g. "/images/photo.jpg"
// - draft: true shows the post only when running locally (npm start),
//          never on the live site
import howToAddAPost from "../posts/how-to-add-a-post.md";

const posts = [
  {
    slug: "how-to-add-a-post",
    title: "How to add a new post",
    date: "2026-12-08",
    file: howToAddAPost,
    draft: true,
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

const visiblePosts = posts
  .filter((post) => showDrafts || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPosts() {
  return visiblePosts;
}

export function getPostBySlug(slug) {
  return visiblePosts.find((post) => post.slug === slug);
}

// "2026-12-08" -> "December 08, 2026" (parsed as a local date, so the day
// never shifts because of the visitor's time zone)
export function formatPostDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
}
