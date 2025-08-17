import mongoose, { Schema } from "mongoose";

const userConnectionSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  connection_list: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});
const userConnection = mongoose.model("user_connection", userConnectionSchema);

export default userConnection;
