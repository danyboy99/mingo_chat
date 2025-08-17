import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    phone_no: {
      type: String,
      unique: true,
    },
    active_status: {
      type: String,
      enum: ["online", "offline"],
    },
    last_seen: {
      type: Date,
    },
    date_of_birth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ["Male", "Female"],
    },
    level: {
      type: String,
      default: "Novice",
    },
    profile_pic: {
      type: String,
      default: "https://www.gravatar.com/avatar/?d=mp&s=200",
    },
  },
  { timestamps: true }
);

const users = mongoose.model("User", userSchema);

export default users;
