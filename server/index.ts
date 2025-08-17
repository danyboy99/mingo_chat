import { error } from "console";
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import UserRouter from "./router/user";
import path from "path";

const app = express();

dotenv.config();

// connect database
let localDB = process.env.LOCAL_DATABASE as string;

mongoose
  .connect(localDB)
  .then(() => console.log("connected to database successfuly"))
  .catch((error) => console.log(error));

// Set EJS as view engine
app.set("view engine", "ejs");

// Set views folder
app.set("views", path.join(__dirname, "../views"));

app.get("/", (req: Request, res: Response) => {
  return res.render("index");
});
// user routes
app.use("/user", UserRouter);
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`application is running on port ${port}`);
});
