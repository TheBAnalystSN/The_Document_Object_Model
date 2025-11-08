# Interactive Personal Blog Platform (SBA)

**Course:** The Document Object Model — Skills-Based Assessment  
**Author:** Dustin Robertson  
**Date:** 11/08/2025

---

## Project Description

This is a small client-side blog application that allows users to:

- Create new posts (title + content)
- Edit existing posts
- Delete posts
- Persist posts using `localStorage` so they remain after refreshing the page

All functionality is implemented with JavaScript and focuses on DOM manipulation, event handling, form validation, and storage.

---

## Files

- `index.html` — HTML structure and form
- `styles.css` — Basic styling for the UI
- `script.js` — JavaScript logic (create/edit/delete posts, validation, localStorage)
- `README.md` — This file

---

## How to run

1. Clone or download this repository (or copy the files into a folder).
2. Open `index.html` in a modern web browser (Chrome, Firefox, Edge).
3. No server is required — the application runs entirely in the browser.

---

## Features implemented

- **Create posts**: form with required title and content fields. Validation displays friendly error messages.
- **Display posts**: posts are rendered dynamically; most recent posts appear first.
- **Edit posts**: each post has an Edit button which populates the form; submit updates the existing post.
- **Delete posts**: each post has a Delete button with confirmation.
- **localStorage**: posts are saved as an array of objects in `localStorage` under the key `personal_blog_posts_v1`. Create, update, and delete operations persist to storage.
- **Accessibility**: basic labels, `aria-live` used for error areas and posts container.

---

## Implementation notes & code structure

- `script.js` is organized with helper functions:
  - `generateId()` creates a simple unique id
  - `savePostsToStorage()` / `loadPostsFromStorage()` handle persistence
  - `renderPosts()` builds post cards dynamically
  - Validation logic shows errors in `title-error` and `content-error` spans
  - Event delegation is used on the posts container for Edit/Delete actions

Inline comments in `script.js` explain logic for each major section.

---


