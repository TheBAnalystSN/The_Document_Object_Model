/* script.js Interactive Personal blog Platform */
/*Features: Create, edit, delete posts + localStorage persistence + validation */

/* ---- Global State ---- */
let posts = []; // array of post objects { id, title, content, timestamp }
let editingId = null; // if not null, form is in "edit mode" for this id
