import express from "express";
import path from "path";
import posts from "./routes/posts.js";
const app = express();
//PORT
const port = process.env.PORT || 8000;
//setup static folder
// app.use(express.static(path.join(__dirname, "public")));
//routes
app.use("/api/posts", posts);
app.listen(port, () => console.log(`Server is running on port ${port}`));
