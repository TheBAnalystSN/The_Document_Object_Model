/* script.js Interactive Personal blog Platform */
/*Features: Create, edit, delete posts + localStorage persistence + validation */

/* ---- Global State ---- */
let posts = []; // array of post objects { id, title, content, timestamp }
let editingId = null; // if not null, form is in "edit mode" for this id

/* ---------- DOM Elements ---------- */
const postForm = document.getElementById('post-form');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsContainer = document.getElementById('posts-container');
const noPostMsg = document.getElementById('no-post-msg');
const submitBtn = document.getElementById('submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit');

/* ---------- Constants ---------- */
const STORAGE_KEY = 'personal_blog_posts_v1';

/* ------ Generate a simple unique ID using timestamp + random number* ------ */
function generateId() {
  return `p_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

/* Save posts array to localStorage */
function savePostsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

/* Load posts from localStorage into global posts array */
function loadPostsFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) posts = parsed;
  } catch (e) {
    console.error('Failed to parse posts from localStorage', e);
    posts = [];
  }
}

/* Format timestamp to a readable string */
function formatTimestamp(ts) {
  const d = new Date(ts);
  return d.toLocaleString();
}

/* Clear form inputs and state */
function clearForm() {
  postForm.reset();
  editingId = null;
  submitBtn.textContent = 'Add Post';
  cancelEditBtn.classList.add('hidden');
  clearErrors();
}

/* Show validation error for a specific field */
function showError(el, message) {
  el.textContent = message;
}

/* Clear all error messages */
function clearErrors() {
  titleError.textContent = '';
  contentError.textContent = '';
}

/* Render Posts */
function renderPosts() {
  // Clear container
  postsContainer.innerHTML = '';

  if (!posts.length) {
    noPostMsg.style.display = 'block';
    return;
  }
  noPostMsg.style.display = 'none';

   // Render each post (most recent first)
  const fragment = document.createDocumentFragment();
  const sorted = [...posts].sort((a, b) => b.timestamp - a.timestamp);

  for (const post of sorted) {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.setAttribute('data-id', post.id);

    const titleEl = document.createElement('h3');
    titleEl.className = 'post-title';
    titleEl.textContent = post.title;
    card.appendChild(titleEl);

    const meta = document.createElement('div');
    meta.className = 'post-meta';
    meta.textContent = `Saved: ${formatTimestamp(post.timestamp)}`;
    card.appendChild(meta);

    const contentEl = document.createElement('div');
    contentEl.className = 'post-content';
    contentEl.textContent = post.content;
    card.appendChild(contentEl);

    const actions = document.createElement('div');
    actions.className = 'post-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'action-btn edit';
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('data-action', 'edit');
    editBtn.setAttribute('data-id', post.id);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('data-action', 'delete');
    deleteBtn.setAttribute('data-id', post.id);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(actions);
    fragment.appendChild(card);
  }

  postsContainer.appendChild(fragment);
}

/* ------ Form Submission & Validation ------ */
function validateForm() {
  clearErrors();
  let valid = true;

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title) {
    showError(titleError, 'Please enter a title for your post.');
    valid = false;
  } else if (title.length > 100) {
    showError(titleError, 'Title must be 100 characters or fewer.');
    valid = false;
  }

  if (!content) {
    showError(contentError, 'Please add some content for the post.');
    valid = false;
  } else if (content.length > 5000) {
    showError(contentError, 'Content is too long.');
    valid = false;
  }

  return valid;
}

/*  Handle form submit - create new post or update existing post  */
function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) return;

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (editingId) {
    // Update existing post
    const index = posts.findIndex(p => p.id === editingId);
    if (index !== -1) {
      posts[index].title = title;
      posts[index].content = content;
      posts[index].timestamp = Date.now(); // update timestamp
      savePostsToStorage();
      renderPosts();
      clearForm();
    } else {
      // If editingId is not found, just clear form to reset state
      clearForm();
    }
  } else {
    // Create new post
    const newPost = {
      id: generateId(),
      title,
      content,
      timestamp: Date.now()
    };
    posts.push(newPost);
    savePostsToStorage();
    renderPosts();
    clearForm();
  }
}

/* -------- Edit & Delete Handlers (Event Delegation) -------- */
function handlePostsContainerClick(e) {
  const action = e.target?.getAttribute('data-action');
  const id = e.target?.getAttribute('data-id');

  if (!action || !id) return;

  if (action === 'edit') {
    startEditPost(id);
  } else if (action === 'delete') {
    deletePost(id);
  }
}

/* Edit a post: populate form and switch to edit mode */
function startEditPost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  editingId = id;
  titleInput.value = post.title;
  contentInput.value = post.content;
  submitBtn.textContent = 'Update Post';
  cancelEditBtn.classList.remove('hidden');
  titleInput.focus();
}

/* Delete a post from array and storage, then re-render */
function deletePost(id) {
  const confirmed = confirm('Are you sure you want to delete this post?');
  if (!confirmed) return;

  posts = posts.filter(p => p.id !== id);
  savePostsToStorage();
  renderPosts();

  // If we were editing the deleted post, reset the form
  if (editingId === id) clearForm();
}

/* ---------- Init ---------- */

function init() {
  // Load posts from storage
  loadPostsFromStorage();
  renderPosts();

  // Event listeners
  postForm.addEventListener('submit', handleFormSubmit);
  postsContainer.addEventListener('click', handlePostsContainerClick);

  // Cancel edit button
  cancelEditBtn.addEventListener('click', () => {
    clearForm();
  });

  // Simple accessibility: clear errors on input
  titleInput.addEventListener('input', () => titleError.textContent = '');
  contentInput.addEventListener('input', () => contentError.textContent = '');
}

// Run init on script load
init();