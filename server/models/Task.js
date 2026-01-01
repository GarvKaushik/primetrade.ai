import mongoose from "mongoose";
export default mongoose.model(
  "Task",
  new mongoose.Schema({
    title: String,
    user: mongoose.Schema.Types.ObjectId,
  })
);
