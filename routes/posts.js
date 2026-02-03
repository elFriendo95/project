const express = require("express");
const router = express.Router();
let posts = [
  { id: 1, post: "Post One" },
  { id: 2, post: "Post Two" },
  { id: 3, post: "Post Three" },
];
//get all posts
router.get("/", (req, res) => {
  const limit = parseInt(req.query.limit);
  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(posts.slice(0, limit));
  } else {
    res.status(200).json(posts);
  }
});
//get single post
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    return res
      .status(404)
      .json({ msg: `A post with id of ${id} was not found` });
  }
  res.status(200).json(post);
});
module.exports = router;
