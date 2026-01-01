import jwt from "jsonwebtoken";
import Task from "../models/Task.js";
import express from "express";

const router = express.Router();

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.userId = decoded.id;
  next();
};

router.get("/", protect, async (req, res) => {
  res.json(await Task.find({ user: req.userId }));
});

router.post("/", protect, async (req, res) => {
  res.json(await Task.create({ title: req.body.title, user: req.userId }));
});

router.delete("/:id", protect, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

export default router;
