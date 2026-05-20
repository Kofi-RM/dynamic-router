// lib/posts.ts
export type postType = {
  id:number,
  slug:string,
  title:string,
  content:string,
}

export const posts = [
  {
    id: 1,
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    content: `
React is a JavaScript library for building user interfaces.
It allows developers to create reusable UI components and
manage application state efficiently.

One of React’s biggest strengths is its component-based architecture,
which makes large applications easier to maintain and scale.
    `,
  },
  {
    id: 2,
    slug: "why-typescript-is-worth-learning",
    title: "Why TypeScript Is Worth Learning",
    content: `
TypeScript extends JavaScript by adding static typing.
This helps catch bugs earlier and improves the developer experience.

Many modern frameworks and companies use TypeScript because it makes
large codebases easier to understand and maintain.
    `,
  },
  {
    id: 3,
    slug: "understanding-async-await",
    title: "Understanding Async/Await",
    content: `
Async and await make working with asynchronous code much cleaner.

Instead of chaining multiple .then() calls, async/await allows
you to write asynchronous code that looks synchronous and is
easier to read.
    `,
  },
  {
    id: 4,
    slug: "css-flexbox-vs-grid",
    title: "CSS Flexbox vs Grid",
    content: `
Flexbox is designed for one-dimensional layouts,
while CSS Grid is built for two-dimensional layouts.

Flexbox is great for aligning items in rows or columns,
whereas Grid excels at creating full-page layouts.
    `,
  },
];