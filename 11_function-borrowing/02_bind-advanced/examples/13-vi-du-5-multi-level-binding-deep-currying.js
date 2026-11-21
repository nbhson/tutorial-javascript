function createPost(author, title, content) {
  return { author, title, content, published: false };
}

// Currying từng bước
const makePostWithTitle = createPost.bind(null, "Admin");
const draftPost = makePostWithTitle.bind(null, "JS Tutorial");
const post = draftPost("Understanding this keyword");

console.log(post); 
// { author: "Admin", title: "JS Tutorial", content: "Understanding this keyword", published: false }
