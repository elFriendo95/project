import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import posts from "./routes/posts.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";
const app = express();
//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//logger middleware
app.use(logger);
//PORT
const port = process.env.PORT || 8000;
//get directory name
const __fileame = fileURLToPath(import.meta.url);
console.log(__fileame);
const __dirname = path.dirname(__fileame);

//setup static folder
app.use(express.static(path.join(__dirname, "public")));
//routes
app.use("/api/posts", posts);

//error handler
app.use(notFound);
app.use(errorHandler);
app.listen(port, () => console.log(`Server is running on port ${port}`));
