const express = require("express");
const path = require("path");
const posts = require("./routes/posts");
const app = express();
//PORT
const port = process.env.PORT || 8000;
//setup static folder
// app.use(express.static(path.join(__dirname, "public")));
//routes
app.use("/api/posts", posts);
app.listen(port, () => console.log(`Server is running on port ${port}`));
