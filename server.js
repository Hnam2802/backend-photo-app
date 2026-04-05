import express from "express";
import cors from "cors";
import models from "./models.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/test/info", (req, res) => {
  res.json(models.schemaInfo());
});

app.get("/user/list", (req, res) => {
  res.json(models.userListModel());
});

app.get("/user/:id", (req, res) => {
  const user = models.userModel(req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
});

app.get("/photosOfUser/:id", (req, res) => {
  const photos = models.photoOfUserModel(req.params.id);
  if (!photos) {
    return res.status(404).json({ error: "Photos not found" });
  }
  res.json(photos);
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});