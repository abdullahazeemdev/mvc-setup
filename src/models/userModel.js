import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [6 , "password must be than 6"]
    },
    age: {
      type: Number,
      required: true,
      min: 12,
    },
  },
);

const User = mongoose.model("User", userSchema);

export default User;