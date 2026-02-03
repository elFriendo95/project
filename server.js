const express = require("express");
const path = require("path");
const app = express();
//PORT
const port = process.env.PORT || 8000;
//setup static folder
// app.use(express.static(path.join(__dirname, "public")));
let posts = [
  { id: 1, post: "Post One" },
  { id: 2, post: "Post Two" },
  { id: 3, post: "Post Three" },
];
app.get("/api/posts", (req, res) => {
  res.json(posts);
});
app.listen(port, () => console.log(`Server is running on port ${port}`));
