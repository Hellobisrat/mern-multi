import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import postRoutes from "./routes/postRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo-service:27017/blog")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ADD THIS
app.use("/api/posts", postRoutes);

app.listen(5000, () => console.log("Blog backend running on port 5000"));

